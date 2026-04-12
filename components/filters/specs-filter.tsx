'use client';

import * as React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useFilters } from '../../hooks/use-filters';
import { Bed, Bath } from 'lucide-react';

/**
 * Filter component for selecting number of bedrooms and bathrooms.
 * Refined for Luxe aesthetic.
 */
export function SpecsFilter() {
  const { filters, setFilters } = useFilters();

  return (
    <div className='flex items-center gap-4'>
      <div className='flex-1'>
        <Select
          value={filters.beds?.toString() || 'any'}
          onValueChange={(value) => setFilters({ beds: !value || value === 'any' ? undefined : parseInt(value, 10) })}
        >
          <SelectTrigger className='w-full h-11 rounded-xl bg-muted/50 border-border focus:ring-primary/20 font-light' data-testid='beds-trigger' aria-label='Number of bedrooms'>
            <div className="flex items-center gap-2">
              <Bed data-icon="inline-start" className="size-4 text-primary/60" />
              <SelectValue placeholder='Beds' />
            </div>
          </SelectTrigger>
          <SelectContent className="rounded-2xl border shadow-soft">
            <SelectItem value='any' className="rounded-lg">Any Beds</SelectItem>
            <SelectItem value='1' className="rounded-lg">1+ Bed</SelectItem>
            <SelectItem value='2' className="rounded-lg">2+ Beds</SelectItem>
            <SelectItem value='3' className="rounded-lg">3+ Beds</SelectItem>
            <SelectItem value='4' className="rounded-lg">4+ Beds</SelectItem>
            <SelectItem value='5' className="rounded-lg">5+ Beds</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className='flex-1'>
        <Select
          value={filters.baths?.toString() || 'any'}
          onValueChange={(value) => setFilters({ baths: !value || value === 'any' ? undefined : parseInt(value, 10) })}
        >
          <SelectTrigger className='w-full h-11 rounded-xl bg-muted/50 border-border focus:ring-primary/20 font-light' data-testid='baths-trigger' aria-label='Number of bathrooms'>
            <div className="flex items-center gap-2">
              <Bath data-icon="inline-start" className="size-4 text-primary/60" />
              <SelectValue placeholder='Baths' />
            </div>
          </SelectTrigger>
          <SelectContent className="rounded-2xl border shadow-soft">
            <SelectItem value='any' className="rounded-lg">Any Baths</SelectItem>
            <SelectItem value='1' className="rounded-lg">1+ Bath</SelectItem>
            <SelectItem value='2' className="rounded-lg">2+ Baths</SelectItem>
            <SelectItem value='3' className="rounded-lg">3+ Baths</SelectItem>
            <SelectItem value='4' className="rounded-lg">4+ Baths</SelectItem>
            <SelectItem value='5' className="rounded-lg">5+ Baths</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
