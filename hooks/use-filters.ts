'use client';

import { useState, useCallback, useRef } from 'react';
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
  
  // Track previous search params to reset state when URL changes externally (e.g. back button)
  const [prevParamsString, setPrevParamsString] = useState(searchParams.toString());
  
  const currentParamsString = searchParams.toString();
  if (currentParamsString !== prevParamsString) {
    setPrevParamsString(currentParamsString);
    setFiltersState(parseFilters(searchParams));
  }

  const updateUrl = useCallback((newFilters: FilterState) => {
    const query = serializeFilters(newFilters);
    const url = query ? `${pathname}?${query}` : pathname;
    router.replace(url, { scroll: false });
  }, [pathname, router]);

  const setFilters = useCallback((updates: Partial<FilterState>) => {
    setFiltersState((prev) => {
      const newFilters = { ...prev, ...updates };
      
      // Side effect: Update URL (debounced if needed)
      // We do this outside the setState return to keep it relatively clean,
      // though doing it here is still slightly impure. 
      // But since we need the computed newFilters, this is a common pattern in hooks.
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }

      if (updates.location !== undefined) {
        debounceTimer.current = setTimeout(() => {
          updateUrl(newFilters);
        }, 500);
      } else {
        updateUrl(newFilters);
      }
      
      return newFilters;
    });
  }, [updateUrl]);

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
