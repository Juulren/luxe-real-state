'use client';

import * as React from 'react';
import { SiteHeader } from '@/components/site-header';
import { PropertyGrid } from '@/components/property-grid';
import { mockProperties, Property } from '@/lib/mock-data';
import { useFilters } from '@/hooks/use-filters';
import { FiltersModal } from '@/components/filters-modal';
import { fetchProperties } from '@/lib/user-actions';

/**
 * Search results page.
 */
export default function PropertiesPage() {
  const { filters } = useFilters();
  const [properties, setProperties] = React.useState<Property[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const loadProperties = async () => {
      setLoading(true);
      // In a real app, we would fetch from Supabase:
      // const data = await fetchProperties(filters);
      
      // For now, we filter the mock data locally to demonstrate functionality:
      let filtered = [...mockProperties];
      
      if (filters.location) {
        filtered = filtered.filter(p => p.location.toLowerCase().includes(filters.location!.toLowerCase()));
      }
      if (filters.minPrice !== undefined) {
        filtered = filtered.filter(p => p.price >= filters.minPrice!);
      }
      if (filters.maxPrice !== undefined) {
        filtered = filtered.filter(p => p.price <= filters.maxPrice!);
      }
      if (filters.beds !== undefined) {
        filtered = filtered.filter(p => p.beds >= filters.beds!);
      }
      if (filters.baths !== undefined) {
        filtered = filtered.filter(p => p.baths >= filters.baths!);
      }
      if (filters.propertyType && filters.propertyType.length > 0) {
        filtered = filtered.filter(p => filters.propertyType!.includes(p.type));
      }

      setProperties(filtered);
      setLoading(false);
    };

    loadProperties();
  }, [filters]);

  return (
    <div className='min-h-screen bg-background'>
      <SiteHeader />
      <main className='container mx-auto px-8 py-12'>
        <div className='flex flex-col gap-8'>
          <div className='flex items-center justify-between'>
            <div>
              <h1 className='text-3xl font-bold font-heading'>Properties</h1>
              <p className='text-muted-foreground mt-1'>
                {loading ? 'Searching...' : `${properties.length} results found`}
              </p>
            </div>
            <FiltersModal />
          </div>
          
          {loading ? (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
              {[...Array(8)].map((_, i) => (
                <div key={i} className='h-[400px] bg-muted animate-pulse rounded-xl' />
              ))}
            </div>
          ) : (
            <PropertyGrid properties={properties} />
          )}
        </div>
      </main>
    </div>
  );
}
