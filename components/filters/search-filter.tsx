'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { useFilters } from '../../hooks/use-filters';
import { Search } from 'lucide-react';

/**
 * Input component for filtering properties by name.
 * Refined for Luxe aesthetic.
 */
export function SearchFilter() {
  const { filters, setFilters } = useFilters();

  return (
    <div className='relative group'>
      <Search data-icon="inline-start" className='absolute left-4 top-3.5 size-4 text-muted-foreground group-focus-within:text-primary transition-colors' />
      <Input
        type='text'
        placeholder='Search by property name...'
        value={filters.search || ''}
        onChange={(e) => setFilters({ search: e.target.value })}
        className='pl-11 h-11 rounded-xl bg-muted/50 border-border focus-visible:ring-primary/20 font-light placeholder:text-muted-foreground/50'
      />
    </div>
  );
}
