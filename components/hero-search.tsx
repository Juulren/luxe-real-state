'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, SlidersHorizontal } from 'lucide-react';
import { FiltersModal } from './filters-modal';
import { useFilters } from '../hooks/use-filters';
import { cn } from '@/lib/utils';

/**
 * Hero search component for the home page.
 * Refined for Luxe aesthetic based on home_discover_screen.
 */
export function HeroSearch() {
  const { filters, setFilters, submitFilters } = useFilters();

  return (
    <div className='w-full max-w-3xl mx-auto flex flex-col gap-8 items-center'>
      <div className='w-full bg-white dark:bg-white/5 p-2 rounded-2xl shadow-soft border border-nordic-dark/5 flex items-center gap-2 group focus-within:ring-2 focus-within:ring-mosque/20 transition-all'>
        <div className='flex-1 relative'>
          <Search className='absolute left-4 top-3.5 h-5 w-5 text-nordic-muted transition-colors group-focus-within:text-mosque' />
          <Input
            type='text'
            placeholder='Search by city, neighborhood, or address...'
            className='h-12 pl-12 border-none shadow-none focus-visible:ring-0 text-lg font-light placeholder:text-nordic-muted/40 bg-transparent text-nordic-dark dark:text-white'
            value={filters.location || ''}
            onChange={(e) => setFilters({ location: e.target.value })}
            onKeyDown={(e) => e.key === 'Enter' && submitFilters('/properties')}
          />
        </div>
        <Button 
          className='h-12 px-8 rounded-xl font-semibold text-sm bg-mosque hover:bg-mosque/90 text-white transition-all shadow-lg shadow-mosque/20'
          onClick={() => submitFilters('/properties')}
        >
          Search
        </Button>
      </div>

      <div className="flex items-center justify-center gap-3 overflow-x-auto hide-scroll py-2 px-4 -mx-4 w-full">
        <Button 
          variant="default" 
          className="rounded-full px-6 bg-nordic-dark text-white font-medium shadow-lg shadow-nordic-dark/10 hover:bg-nordic-dark/90"
          onClick={() => setFilters({ type: undefined })}
        >
          All
        </Button>
        {['House', 'Apartment', 'Villa', 'Penthouse'].map((type) => (
          <Button 
            key={type}
            variant="outline"
            className="rounded-full px-6 bg-white dark:bg-white/5 border-nordic-dark/5 text-nordic-muted hover:text-nordic-dark hover:border-mosque/50 font-medium transition-all hover:bg-mosque/5"
            onClick={() => {
              setFilters({ type: type as any });
              submitFilters('/properties');
            }}
          >
            {type}
          </Button>
        ))}
        <div className="w-px h-6 bg-nordic-dark/10 mx-2 hidden sm:block"></div>
        <FiltersModal />
      </div>
    </div>
  );
}
