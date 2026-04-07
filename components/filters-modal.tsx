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
import { buttonVariants } from '@/components/ui/button';
import { SlidersHorizontal } from 'lucide-react';
import { useFilters } from '../hooks/use-filters';
import { cn } from '@/lib/utils';
import { LocationFilter } from './location-filter';
import { PriceRangeFilter } from './price-range-filter';
import { PropertyTypeFilter } from './property-type-filter';
import { SpecsFilter } from './specs-filter';
import { ScrollArea } from '@/components/ui/scroll-area';

/**
 * Reusable modal component for property search filters.
 */
export function FiltersModal() {
  const { filters, setFilters, clearFilters } = useFilters();

  return (
    <Dialog>
      <DialogTrigger 
        className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'h-9 font-medium flex items-center gap-2')}
        data-testid='filters-trigger'
      >
        <SlidersHorizontal className='h-4 w-4' />
        Filters
      </DialogTrigger>
      <DialogContent className='sm:max-w-xl p-0 gap-0'>
        <DialogHeader className='p-6 pb-2'>
          <DialogTitle className='text-xl'>Filters</DialogTitle>
        </DialogHeader>
        
        <ScrollArea className='max-h-[70vh] px-6'>
          <div className='py-4 space-y-8'>
            <div className='space-y-3'>
              <label className='text-xs font-semibold text-gray-500 uppercase tracking-wider'>
                Location
              </label>
              <LocationFilter />
            </div>

            <div className='space-y-3'>
              <label className='text-xs font-semibold text-gray-500 uppercase tracking-wider'>
                Price Range
              </label>
              <PriceRangeFilter />
            </div>

            <div className='space-y-3'>
              <label className='text-xs font-semibold text-gray-500 uppercase tracking-wider'>
                Property Type
              </label>
              <PropertyTypeFilter />
            </div>

            <div className='space-y-3'>
              <label className='text-xs font-semibold text-gray-500 uppercase tracking-wider'>
                Rooms
              </label>
              <SpecsFilter />
            </div>
          </div>
        </ScrollArea>

        <DialogFooter className='p-6 pt-2 sm:justify-between border-t mt-4'>
          <Button 
            variant='ghost' 
            onClick={clearFilters}
            className='text-muted-foreground hover:text-foreground'
          >
            Clear All
          </Button>
          <DialogClose
            render={
              <Button type='submit'>Show Results</Button>
            }
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
