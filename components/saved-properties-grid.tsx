'use client';

import { Property } from '@/lib/mock-data';
import { PropertyCard } from './property-card';

interface SavedPropertiesGridProps {
  properties: Property[];
  onRemove?: (id: string) => void;
}

/**
 * Component to display a grid of user's saved properties.
 */
export function SavedPropertiesGrid({ properties, onRemove }: SavedPropertiesGridProps) {
  if (properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center bg-muted/30 rounded-2xl border border-dashed border-muted-foreground/20">
        <div className="text-4xl mb-4">🏠</div>
        <h3 className="text-xl font-bold text-foreground">No saved properties yet</h3>
        <p className="text-muted-foreground mt-2 max-w-xs">
          Start exploring and save properties you love to see them here.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property) => (
        <div key={property.id} className="relative group">
          <PropertyCard property={property} />
          {onRemove && (
            <button
              onClick={() => onRemove(property.id)}
              className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-destructive hover:text-white p-2 rounded-full shadow-md transition-colors text-destructive"
              aria-label={`Remove ${property.title} from favorites`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
