'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { FilterState, parseFilters, serializeFilters } from '@/lib/filters';

/**
 * Custom hook to manage real-time filter state and synchronize with the URL.
 * 
 * @returns An object containing the current filters, a function to update them, and a function to clear them.
 */
export function useFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  
  const [filters, setFiltersState] = useState<FilterState>(() => parseFilters(searchParams));
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const lastSearchParams = useRef(searchParams.toString());

  useEffect(() => {
    const currentParams = searchParams.toString();
    if (currentParams !== lastSearchParams.current) {
      setFiltersState(parseFilters(searchParams));
      lastSearchParams.current = currentParams;
    }
  }, [searchParams]);

  const updateUrl = useCallback((newFilters: FilterState) => {
    const query = serializeFilters(newFilters);
    const url = query ? `${pathname}?${query}` : pathname;
    router.replace(url, { scroll: false });
  }, [pathname, router]);

  const setFilters = useCallback((updates: Partial<FilterState>) => {
    const newFilters = { ...filters, ...updates };
    setFiltersState(newFilters);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Debounce location updates
    if (updates.location !== undefined) {
      debounceTimer.current = setTimeout(() => {
        updateUrl(newFilters);
      }, 500);
    } else {
      updateUrl(newFilters);
    }
  }, [filters, updateUrl]);

  const clearFilters = useCallback(() => {
    const defaultFilters: FilterState = {
      location: '',
      minPrice: undefined,
      maxPrice: undefined,
      beds: undefined,
      baths: undefined,
      propertyType: [],
    };
    setFiltersState(defaultFilters);
    updateUrl(defaultFilters);
  }, [updateUrl]);

  const submitFilters = useCallback((basePath?: string) => {
    const query = serializeFilters(filters);
    const targetPath = basePath || pathname;
    const url = query ? `${targetPath}?${query}` : targetPath;
    router.push(url);
  }, [filters, pathname, router]);

  return {
    filters,
    setFilters,
    clearFilters,
    submitFilters,
  };
}
