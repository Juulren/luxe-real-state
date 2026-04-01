'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { useFilters } from '../hooks/use-filters';

/**
 * Component for filtering properties by price range using number inputs.
 */
export function PriceRangeFilter() {
  const { filters, setFilters } = useFilters();

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFilters({ minPrice: value ? parseInt(value, 10) : undefined });
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFilters({ maxPrice: value ? parseInt(value, 10) : undefined });
  };

  return (
    <div className='flex items-center gap-4'>
      <div className='flex-1 space-y-1.5'>
        <Input
          type='number'
          placeholder='Min Price'
          value={filters.minPrice ?? ''}
          onChange={handleMinChange}
          className='h-10'
          aria-label='Minimum price'
        />
      </div>
      <span className='text-muted-foreground' aria-hidden='true'>–</span>
      <div className='flex-1 space-y-1.5'>
        <Input
          type='number'
          placeholder='Max Price'
          value={filters.maxPrice ?? ''}
          onChange={handleMaxChange}
          className='h-10'
          aria-label='Maximum price'
        />
      </div>
    </div>
  );
}
