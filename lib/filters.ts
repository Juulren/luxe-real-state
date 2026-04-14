export interface FilterState {
  search?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  beds?: number;
  baths?: number;
  propertyType?: string[];
  status?: string;
}

/**
 * Parses URLSearchParams into a FilterState object.
 * 
 * @param params - The search parameters from the URL.
 * @returns The parsed filter state.
 */
export function parseFilters(params: URLSearchParams): FilterState {
  const minPrice = params.get('minPrice');
  const maxPrice = params.get('maxPrice');
  const beds = params.get('beds');
  const baths = params.get('baths');

  return {
    search: params.get('search') || '',
    location: params.get('location') || '',
    minPrice: minPrice ? parseInt(minPrice, 10) : undefined,
    maxPrice: maxPrice ? parseInt(maxPrice, 10) : undefined,
    beds: beds ? parseInt(beds, 10) : undefined,
    baths: baths ? parseInt(baths, 10) : undefined,
    propertyType: params.getAll('propertyType'),
    status: params.get('status') || undefined,
  };
}

/**
 * Serializes a FilterState object into a URL query string.
 * 
 * @param filters - The filter state to serialize.
 * @returns The serialized query string.
 */
export function serializeFilters(filters: FilterState): string {
  const params = new URLSearchParams();

  if (filters.search) {
    params.set('search', filters.search);
  }

  if (filters.location) {
    params.set('location', filters.location);
  }

  if (filters.minPrice !== undefined) {
    params.set('minPrice', filters.minPrice.toString());
  }

  if (filters.maxPrice !== undefined) {
    params.set('maxPrice', filters.maxPrice.toString());
  }

  if (filters.beds !== undefined) {
    params.set('beds', filters.beds.toString());
  }

  if (filters.baths !== undefined) {
    params.set('baths', filters.baths.toString());
  }

  if (filters.status) {
    params.set('status', filters.status);
  }

  if (filters.propertyType && filters.propertyType.length > 0) {
    filters.propertyType.forEach((type) => {
      params.append('propertyType', type);
    });
  }

  return params.toString();
}

/**
 * Applies filters to a Supabase query builder.
 * 
 * @param query - The Supabase query builder.
 * @param filters - The filter state to apply.
 * @returns The updated query builder.
 */
export function applyFilters<T extends { 
  ilike: (col: string, val: string) => T; 
  eq: (col: string, val: any) => T;
  gte: (col: string, val: any) => T; 
  lte: (col: string, val: any) => T; 
  in: (col: string, val: any[]) => T; 
}>(query: T, filters: FilterState): T {
  let updatedQuery = query;

  if (filters.search) {
    updatedQuery = updatedQuery.ilike('title', `%${filters.search}%`);
  }

  if (filters.location) {
    updatedQuery = updatedQuery.ilike('address', `%${filters.location}%`);
  }

  if (filters.status) {
    updatedQuery = updatedQuery.eq('status', filters.status);
  }

  if (filters.minPrice !== undefined) {
    updatedQuery = updatedQuery.gte('price', filters.minPrice);
  }

  if (filters.maxPrice !== undefined) {
    updatedQuery = updatedQuery.lte('price', filters.maxPrice);
  }

  if (filters.beds !== undefined) {
    updatedQuery = updatedQuery.gte('beds', filters.beds);
  }

  if (filters.baths !== undefined) {
    updatedQuery = updatedQuery.gte('baths', filters.baths);
  }

  if (filters.propertyType && filters.propertyType.length > 0) {
    updatedQuery = updatedQuery.in('type', filters.propertyType);
  }

  return updatedQuery;
}
