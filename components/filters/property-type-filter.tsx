'use client';

import * as React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useFilters } from '../../hooks/use-filters';
import { cn } from '@/lib/utils';

const propertyTypes = ['House', 'Apartment', 'Villa', 'Penthouse', 'Studio'];

/**
 * Filter component for selecting multiple property types.
 * Refined for Luxe aesthetic.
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
    <div className='grid grid-cols-2 gap-3'>
      {propertyTypes.map((type) => {
        const isChecked = (filters.propertyType || []).includes(type);
        return (
          <div 
            key={type} 
            className={cn(
              "flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer group",
              isChecked 
                ? "bg-primary/5 border-primary/20 text-primary" 
                : "bg-muted/30 border-border text-muted-foreground/70 hover:border-primary/30"
            )}
            onClick={() => handleToggle(type)}
          >
            <Label
              htmlFor={`type-${type}`}
              className='text-[10px] font-bold uppercase tracking-widest cursor-pointer'
            >
              {type}
            </Label>
            <Checkbox
              id={`type-${type}`}
              checked={isChecked}
              onCheckedChange={() => handleToggle(type)}
              className={cn(
                "rounded-full border-input transition-colors",
                isChecked ? "bg-primary border-primary text-primary-foreground" : ""
              )}
              data-testid={`type-checkbox-${type}`}
            />
          </div>
        );
      })}
    </div>
  );
}
