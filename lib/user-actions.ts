'use server';

import { createServerSupabaseClient } from './supabase';
import { Property, mockProperties } from './mock-data';
import { PostgrestError } from '@supabase/supabase-js';
import { FilterState, applyFilters } from './filters';

export type UserRole = 'Admin' | 'Agent' | 'Client';

export interface User {
  id: string;
  full_name: string;
  email: string;
  avatar_url?: string;
  role: UserRole;
  created_at?: string;
  location?: string;
}

/**
 * Helper to transform property data from Supabase to match the Property interface.
 * Handles PostGIS location objects and nested images/amenities.
 */
const transformProperty = (property: any): Property => {
  if (!property) return property;

  return {
    ...property,
    location: typeof property.location === 'object' && property.location !== null 
      ? property.address || 'Unknown' 
      : property.location,
    images: property.property_images?.sort((a: any, b: any) => a.order - b.order).map((img: any) => img.image_url) || 
            (property.main_image ? [property.main_image] : []),
    amenities: property.property_amenities?.map((pa: any) => pa.amenities.name) || [],
  } as Property;
};

/**
 * Fetches all users from the profiles table.
 * 
 * @returns A list of users.
 */
export const fetchUsers = async (): Promise<User[]> => {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('full_name', { ascending: true });

  if (error) {
    console.error('Error fetching users:', error);
    return [];
  }

  return (data as User[]) || [];
};

/**
 * Fetches a single user profile by its ID.
 * 
 * @param userId - The ID of the user to fetch.
 * @returns The user profile data, or null if not found.
 */
export const fetchUserProfile = async (userId: string): Promise<User | null> => {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error(`Error fetching user profile ${userId}:`, error);
    return null;
  }

  return data as User;
};

/**
 * Updates a user's profile information.
 * 
 * @param userId - The ID of the user to update.
 * @param updates - The fields to update.
 * @returns An error object if the update failed, or null if successful.
 */
export const updateUser = async (userId: string, updates: Partial<User>): Promise<PostgrestError | null> => {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId);

  if (error) {
    console.error('Error updating user:', error);
    return error;
  }

  return null;
};

/**
 * Deletes a user profile.
 * 
 * @param userId - The ID of the user to delete.
 * @returns An error object if the deletion failed, or null if successful.
 */
export const deleteUser = async (userId: string): Promise<PostgrestError | null> => {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from('profiles')
    .delete()
    .eq('id', userId);

  if (error) {
    console.error('Error deleting user:', error);
    return error;
  }

  return null;
};

/**
 * Fetches all favorite properties for a specific user.
 * 
 * @param {string} userId - The ID of the user.
 * @returns {Promise<Property[]>} A list of favorite properties.
 */
export const fetchFavorites = async (userId: string): Promise<Property[]> => {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from('user_favorites')
    .select('property_id, properties (*, property_images (image_url, "order"), property_amenities (amenities (name)))')
    .eq('user_id', userId);

  if (error) {
    console.error('Error fetching favorites:', error);
    return [];
  }

  // Map the join result to a flat array of transformed properties
  return (data as any[] | null)?.map((fav) => transformProperty(fav.properties)) || [];
};

/**
 * Removes a property from a user's favorites.
 * 
 * @param {string} userId - The ID of the user.
 * @param {string} propertyId - The ID of the property to remove.
 * @returns {Promise<PostgrestError | null>} An error object if the removal failed, or null if successful.
 */
export const removeFavorite = async (userId: string, propertyId: string): Promise<PostgrestError | null> => {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from('user_favorites')
    .delete()
    .match({ user_id: userId, property_id: propertyId });

  if (error) {
    console.error('Error removing favorite:', error);
    return error;
  }

  return null;
};

/**
 * Adds a property to a user's favorites.
 * 
 * @param {string} userId - The ID of the user.
 * @param {string} propertyId - The ID of the property to add.
 * @returns {Promise<PostgrestError | null>} An error object if the addition failed, or null if successful.
 */
export const addFavorite = async (userId: string, propertyId: string): Promise<PostgrestError | null> => {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from('user_favorites')
    .insert({ user_id: userId, property_id: propertyId });

  if (error) {
    console.error('Error adding favorite:', error);
    return error;
  }

  return null;
};

export interface InquiryData {
  property_id: string;
  user_name: string;
  user_email: string;
  phone?: string;
  message?: string;
  preferred_date?: string;
  type: 'Inquiry' | 'Visit';
}

/**
 * Submits a property inquiry or visit request.
 * 
 * @param {InquiryData} inquiryData - The inquiry details.
 * @returns {Promise<PostgrestError | null>} An error object if the submission failed, or null if successful.
 */
export const submitInquiry = async (inquiryData: InquiryData): Promise<PostgrestError | null> => {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from('inquiries')
    .insert(inquiryData);

  if (error) {
    console.error('Error submitting inquiry:', error);
    return error;
  }

  return null;
};

/**
 * Fetches dashboard statistics for the current agent.
 * 
 * @returns {Promise<{ total: number; active: number; pending: number }>} Dashboard stats.
 */
export const fetchDashboardStats = async (): Promise<{ total: number; active: number; pending: number }> => {
  const supabase = await createServerSupabaseClient();
  
  // Total properties
  const { count: total, error: totalError } = await supabase
    .from('properties')
    .select('*', { count: 'exact', head: true });

  // Active properties
  const { count: active, error: activeError } = await supabase
    .from('properties')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'Active');

  // Pending properties
  const { count: pending, error: pendingError } = await supabase
    .from('properties')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'Pending');

  if (totalError || activeError || pendingError) {
    console.error('Error fetching dashboard stats:', totalError || activeError || pendingError);
    return { total: 0, active: 0, pending: 0 };
  }

  return {
    total: total || 0,
    active: active || 0,
    pending: pending || 0,
  };
};

/**
 * Fetches a paginated list of properties for the agent's portfolio.
 * 
 * @param {Object} params - Pagination parameters and filters.
 * @param {number} [params.page=1] - The page number to fetch.
 * @param {number} [params.pageSize=10] - The number of items per page.
 * @param {FilterState} [params.filters] - Optional filters to apply.
 * @returns {Promise<{ data: Property[]; totalCount: number }>} A list of properties and the total count.
 */
export const fetchAgentProperties = async ({ 
  page = 1, 
  pageSize = 10,
  filters
}: { 
  page?: number; 
  pageSize?: number;
  filters?: FilterState;
}): Promise<{ data: Property[]; totalCount: number }> => {
  const supabase = await createServerSupabaseClient();
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase.from('properties').select('*', { count: 'exact' });

  if (filters) {
    query = applyFilters(query, filters);
  }

  const { data, error, count } = await query
    .order('created_at', { ascending: false })
    .range(from, to);

  if (error) {
    console.error('Error fetching agent properties:', error);
    return { data: [], totalCount: 0 };
  }

  return {
    data: (data as any[]).map(transformProperty),
    totalCount: count || 0,
  };
};

/**
 * Fetches a single property by its ID.
 * 
 * @param {string} propertyId - The ID of the property to fetch.
 * @returns {Promise<Property | null>} The property data, or null if not found.
 */
export const fetchPropertyById = async (propertyId: string): Promise<Property | null> => {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from('properties')
    .select(`
      *,
      property_images (image_url, "order"),
      property_amenities (amenities (name))
    `)
    .eq('id', propertyId)
    .single();

  if (error) {
    console.error(`Error fetching property ${propertyId}:`, error);
    return null;
  }

  return transformProperty(data);
};

/**
 * Deletes a property by its ID.
 * 
 * @param {string} propertyId - The ID of the property to delete.
 * @returns {Promise<PostgrestError | null>} An error object if the deletion failed, or null if successful.
 */
export const deleteProperty = async (propertyId: string): Promise<PostgrestError | null> => {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from('properties')
    .delete()
    .eq('id', propertyId);

  if (error) {
    console.error('Error deleting property:', error);
    return error;
  }

  return null;
};

/**
 * Fetches a list of properties with optional filtering.
 * 
 * @param filters - The filter state to apply.
 * @returns {Promise<Property[]>} A list of properties.
 */
export const fetchProperties = async (filters?: FilterState): Promise<Property[]> => {
  const supabase = await createServerSupabaseClient();
  let query = supabase.from('properties').select('*');

  if (filters) {
    query = applyFilters(query, filters);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching properties:', error);
    // Local filtering for mock data fallback on DB error
    return filterMockProperties(mockProperties, filters);
  }

  const results = (data as any[]).map(transformProperty);
  
  // Combine results with mock data if we're in search mode and have few/no results,
  // or if no results are found in the DB.
  if (results.length === 0) {
    return filterMockProperties(mockProperties, filters);
  }

  // If we have results but searching for something specific that might be in mock data, 
  // we could merge, but for now let's just prioritize DB if it has any match.
  return results;
};

/**
 * Helper to filter mock properties locally.
 */
function filterMockProperties(mockProps: Property[], filters?: FilterState): Property[] {
  if (!filters) return mockProps;
  
  let filtered = [...mockProps];
  
  if (filters.search) {
    const searchLower = filters.search.toLowerCase().trim();
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(searchLower) || 
      p.description.toLowerCase().includes(searchLower) ||
      p.address?.toLowerCase().includes(searchLower) ||
      p.location?.toString().toLowerCase().includes(searchLower)
    );
  }
  
  if (filters.status) {
    filtered = filtered.filter(p => p.status === filters.status);
  }
  
  // Handle both propertyType array and potential 'type' property from Home page buttons
  const typeFilter = (filters as any).type || (filters.propertyType && filters.propertyType.length > 0 ? filters.propertyType[0] : null);
  if (typeFilter) {
    filtered = filtered.filter(p => p.type === typeFilter);
  }

  if (filters.minPrice !== undefined) {
    filtered = filtered.filter(p => p.price >= filters.minPrice!);
  }

  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter(p => p.price <= filters.maxPrice!);
  }

  return filtered;
}
