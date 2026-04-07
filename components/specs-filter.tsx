'use client';

import * as React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useFilters } from '../hooks/use-filters';

/**
 * Filter component for selecting number of bedrooms and bathrooms.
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
          <SelectTrigger className='w-full h-10' data-testid='beds-trigger' aria-label='Number of bedrooms'>
            <SelectValue placeholder='Any Beds' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='any'>Any Beds</SelectItem>
            <SelectItem value='1'>1+ Bed</SelectItem>
            <SelectItem value='2'>2+ Beds</SelectItem>
            <SelectItem value='3'>3+ Beds</SelectItem>
            <SelectItem value='4'>4+ Beds</SelectItem>
            <SelectItem value='5'>5+ Beds</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className='flex-1'>
        <Select
          value={filters.baths?.toString() || 'any'}
          onValueChange={(value) => setFilters({ baths: !value || value === 'any' ? undefined : parseInt(value, 10) })}
        >
          <SelectTrigger className='w-full h-10' data-testid='baths-trigger' aria-label='Number of bathrooms'>
            <SelectValue placeholder='Any Baths' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='any'>Any Baths</SelectItem>
            <SelectItem value='1'>1+ Bath</SelectItem>
            <SelectItem value='2'>2+ Baths</SelectItem>
            <SelectItem value='3'>3+ Baths</SelectItem>
            <SelectItem value='4'>4+ Baths</SelectItem>
            <SelectItem value='5'>5+ Baths</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
