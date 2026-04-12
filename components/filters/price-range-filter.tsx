'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { useFilters } from '../../hooks/use-filters';
import { DollarSign } from 'lucide-react';

/**
 * Component for filtering properties by price range using number inputs.
 * Refined for Luxe aesthetic.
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
      <div className='flex-1 relative group'>
        <DollarSign data-icon="inline-start" className='absolute left-3.5 top-3.5 size-3.5 text-muted-foreground group-focus-within:text-primary transition-colors' />
        <Input
          type='number'
          placeholder='Min'
          value={filters.minPrice ?? ''}
          onChange={handleMinChange}
          className='pl-9 h-11 rounded-xl bg-muted/50 border-border focus-visible:ring-primary/20 font-light placeholder:text-muted-foreground/50'
          aria-label='Minimum price'
        />
      </div>
      <span className='text-muted-foreground/30 font-light' aria-hidden='true'>to</span>
      <div className='flex-1 relative group'>
        <DollarSign data-icon="inline-start" className='absolute left-3.5 top-3.5 size-3.5 text-muted-foreground group-focus-within:text-primary transition-colors' />
        <Input
          type='number'
          placeholder='Max'
          value={filters.maxPrice ?? ''}
          onChange={handleMaxChange}
          className='pl-9 h-11 rounded-xl bg-muted/50 border-border focus-visible:ring-primary/20 font-light placeholder:text-muted-foreground/50'
          aria-label='Maximum price'
        />
      </div>
    </div>
  );
}
