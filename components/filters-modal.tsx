'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal } from 'lucide-react';
import { useFilters } from '../hooks/use-filters';
import { SearchFilter } from './filters/search-filter';
import { LocationFilter } from './filters/location-filter';
import { PriceRangeFilter } from './filters/price-range-filter';
import { PropertyTypeFilter } from './filters/property-type-filter';
import { SpecsFilter } from './filters/specs-filter';
import { ScrollArea } from '@/components/ui/scroll-area';

/**
 * Reusable modal component for property search filters.
 * Refined for Luxe aesthetic.
 */
export function FiltersModal() {
  const { clearFilters } = useFilters();

  return (
    <Dialog>
      <DialogTrigger
        render={(props) => (
          <button 
            {...props}
            className="whitespace-nowrap flex items-center gap-2 px-5 h-11 rounded-full text-nordic-dark font-medium text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors border border-nordic-dark/10 outline-none focus-visible:ring-2 focus-visible:ring-mosque cursor-pointer"
          >
            <SlidersHorizontal data-icon="inline-start" className="size-4" />
            <span>Filters</span>
          </button>
        )}
      />
      <DialogContent className='sm:max-w-xl p-0 gap-0 border shadow-premium rounded-[2rem] overflow-hidden bg-white dark:bg-card'>
        <DialogHeader className='p-8 pb-4'>
          <DialogTitle className='text-3xl font-light text-nordic-dark dark:text-white'>Filters</DialogTitle>
        </DialogHeader>
        
        <ScrollArea className='max-h-[60vh] px-8'>
          <div className='py-6 flex flex-col gap-10'>
            <div className='flex flex-col gap-4'>
              <label className='text-[10px] font-bold text-nordic-muted uppercase tracking-[0.2em]'>
                Property Name
              </label>
              <SearchFilter />
            </div>

            <div className='flex flex-col gap-4'>
              <label className='text-[10px] font-bold text-nordic-muted uppercase tracking-[0.2em]'>
                Location
              </label>
              <LocationFilter />
            </div>

            <div className='flex flex-col gap-4'>
              <label className='text-[10px] font-bold text-nordic-muted uppercase tracking-[0.2em]'>
                Price Range
              </label>
              <PriceRangeFilter />
            </div>

            <div className='flex flex-col gap-4'>
              <label className='text-[10px] font-bold text-nordic-muted uppercase tracking-[0.2em]'>
                Property Type
              </label>
              <PropertyTypeFilter />
            </div>

            <div className='flex flex-col gap-4'>
              <label className='text-[10px] font-bold text-nordic-muted uppercase tracking-[0.2em]'>
                Property Specs
              </label>
              <SpecsFilter />
            </div>
          </div>
        </ScrollArea>

        <DialogFooter className='p-8 pt-4 sm:justify-between border-t border-nordic-dark/5 mt-6'>
          <Button 
            variant='ghost' 
            onClick={clearFilters}
            className='text-nordic-muted hover:text-nordic-dark font-semibold text-xs uppercase tracking-widest'
          >
            Clear All
          </Button>
          <DialogClose
            render={(props) => (
              <button 
                {...props}
                className='bg-mosque hover:bg-mosque/90 text-white px-8 rounded-xl font-bold text-xs uppercase tracking-[0.15em] h-12 shadow-lg shadow-mosque/20 border-none outline-none focus-visible:ring-2 focus-visible:ring-mosque cursor-pointer'
              >
                Show Results
              </button>
            )}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
