import { getSupabaseClient } from './supabase';
import { Property } from './mock-data';
import { PostgrestError } from '@supabase/supabase-js';

export type UserRole = 'Admin' | 'Agent' | 'Client';

export interface User {
  id: string;
  full_name: string;
  email: string;
  avatar_url?: string;
  role: UserRole;
  created_at?: string;
}

export const fetchUsers = async (): Promise<User[]> => {
  const supabase = getSupabaseClient();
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

export const updateUser = async (userId: string, updates: Partial<User>): Promise<PostgrestError | null> => {
  const supabase = getSupabaseClient();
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

export const deleteUser = async (userId: string): Promise<PostgrestError | null> => {
  const supabase = getSupabaseClient();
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

export const fetchFavorites = async (userId: string): Promise<Property[]> => {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from('user_favorites')
    .select('property_id, properties (*)')
    .eq('user_id', userId);

  if (error) {
    console.error('Error fetching favorites:', error);
    return [];
  }

  // Map the join result to a flat array of properties
  return (data as unknown as { properties: Property }[] | null)?.map((fav) => fav.properties) || [];
};

export const removeFavorite = async (userId: string, propertyId: string): Promise<PostgrestError | null> => {
  const supabase = getSupabaseClient();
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

export const addFavorite = async (userId: string, propertyId: string): Promise<PostgrestError | null> => {
  const supabase = getSupabaseClient();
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

export const submitInquiry = async (inquiryData: InquiryData): Promise<PostgrestError | null> => {
  const supabase = getSupabaseClient();
  const { error } = await supabase
    .from('inquiries')
    .insert(inquiryData);

  if (error) {
    console.error('Error submitting inquiry:', error);
    return error;
  }

  return null;
};

export const fetchDashboardStats = async (): Promise<{ total: number; active: number; pending: number }> => {
  const supabase = getSupabaseClient();
  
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

export const fetchAgentProperties = async ({ page = 1, pageSize = 10 }: { page?: number; pageSize?: number }): Promise<{ data: Property[]; totalCount: number }> => {
  const supabase = getSupabaseClient();
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const { data, error, count } = await supabase
    .from('properties')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to);

  if (error) {
    console.error('Error fetching agent properties:', error);
    return { data: [], totalCount: 0 };
  }

  return {
    data: (data as Property[]) || [],
    totalCount: count || 0,
  };
};

export const fetchPropertyById = async (propertyId: string): Promise<Property | null> => {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('id', propertyId)
    .single();

  if (error) {
    console.error(`Error fetching property ${propertyId}:`, error);
    return null;
  }

  return data as Property;
};

export const deleteProperty = async (propertyId: string): Promise<PostgrestError | null> => {
  const supabase = getSupabaseClient();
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
