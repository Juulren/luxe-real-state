'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { FiltersModal } from './filters-modal';
import { useFilters } from '../hooks/use-filters';

/**
 * Hero search component for the home page.
 */
export function HeroSearch() {
  const { filters, setFilters, submitFilters } = useFilters();

  return (
    <div className='w-full max-w-2xl bg-white dark:bg-slate-900 p-2 rounded-xl shadow-xl border border-primary/10 flex items-center gap-2'>
      <div className='flex-1 relative'>
        <Search className='absolute left-3 top-3 h-5 w-5 text-muted-foreground' />
        <Input
          type='text'
          placeholder='Search by city, address or ZIP...'
          className='h-11 pl-10 border-none shadow-none focus-visible:ring-0 text-lg'
          value={filters.location || ''}
          onChange={(e) => setFilters({ location: e.target.value })}
          onKeyDown={(e) => e.key === 'Enter' && submitFilters('/properties')}
        />
      </div>
      <div className='h-8 w-px bg-border mx-1' />
      <FiltersModal />
      <Button 
        className='h-11 px-6 rounded-lg font-semibold text-base'
        onClick={() => submitFilters('/properties')}
      >
        Search
      </Button>
    </div>
  );
}
