'use client';

import { Property } from '@/lib/mock-data';
import { PropertyCard } from './property-card';
import { Heart } from 'lucide-react';

interface SavedPropertiesGridProps {
  properties: Property[];
  onRemove?: (id: string) => void;
}

/**
 * Component to display a grid of user's saved properties.
 * Refined for Luxe aesthetic.
 */
export function SavedPropertiesGrid({ properties, onRemove }: SavedPropertiesGridProps) {
  if (properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center bg-white rounded-[2.5rem] border border-nordic-dark/5 shadow-soft">
        <div className="w-20 h-20 bg-hint-green rounded-full flex items-center justify-center mb-6">
          <Heart className="h-10 w-10 text-mosque" />
        </div>
        <h3 className="text-2xl font-light text-nordic-dark">No saved properties yet</h3>
        <p className="text-nordic-muted mt-2 max-w-xs font-light">
          Start exploring and save properties you love to see them here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-2 h-8 bg-mosque rounded-full"></div>
        <h2 className="text-3xl font-light text-nordic-dark">Saved Properties</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((property) => (
          <div key={property.id} className="h-full">
            <PropertyCard 
              property={property} 
              onAction={onRemove}
              actionLabel="Remove from favorites"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
