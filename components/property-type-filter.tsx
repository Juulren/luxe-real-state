'use client';

import * as React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useFilters } from '../hooks/use-filters';

const propertyTypes = ['House', 'Apartment', 'Villa', 'Penthouse', 'Condo', 'Townhouse'];

/**
 * Filter component for selecting multiple property types.
 */
export function PropertyTypeFilter() {
  const { filters, setFilters } = useFilters();

  const handleToggle = (type: string) => {
    const currentTypes = filters.propertyType || [];
    const newTypes = currentTypes.includes(type)
      ? currentTypes.filter((t) => t !== type)
      : [...currentTypes, type];
    
    setFilters({ propertyType: newTypes });
  };

  return (
    <div className='grid grid-cols-2 gap-4'>
      {propertyTypes.map((type) => (
        <div key={type} className='flex items-center space-x-2'>
          <Checkbox
            id={`type-${type}`}
            checked={(filters.propertyType || []).includes(type)}
            onCheckedChange={() => handleToggle(type)}
            data-testid={`type-checkbox-${type}`}
          />
          <Label
            htmlFor={`type-${type}`}
            className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer'
          >
            {type}
          </Label>
        </div>
      ))}
    </div>
  );
}
