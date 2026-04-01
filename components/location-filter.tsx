'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { useFilters } from '../hooks/use-filters';
import { Search } from 'lucide-react';

/**
 * Input component for filtering properties by location.
 */
export function LocationFilter() {
  const { filters, setFilters } = useFilters();

  return (
    <div className='relative'>
      <Search className='absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground' />
      <Input
        type='text'
        placeholder='City, neighborhood, or address'
        value={filters.location || ''}
        onChange={(e) => setFilters({ location: e.target.value })}
        className='pl-9 h-10'
      />
    </div>
  );
}
