'use client';

import * as React from 'react';
import { Suspense } from 'react';
import { SiteHeader } from '@/components/site-header';
import { PropertyGrid } from '@/components/property-grid';
import { Property } from '@/lib/mock-data';
import { useFilters } from '@/hooks/use-filters';
import { FiltersModal } from '@/components/filters-modal';
import { fetchProperties } from '@/lib/user-actions';

/**
 * Inner component that uses filters.
 */
function PropertiesContent() {
  const { filters } = useFilters();
  const [properties, setProperties] = React.useState<Property[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const loadProperties = async () => {
      setLoading(true);
      const data = await fetchProperties(filters);
      setProperties(data);
      setLoading(false);
    };

    loadProperties();
  }, [filters]);

  return (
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
  );
}

/**
 * Search results page with Suspense boundary.
 */
export default function PropertiesPage() {
  return (
    <div className='min-h-screen bg-background'>
      <SiteHeader />
      <main className='container mx-auto px-8 py-12'>
        <Suspense fallback={
          <div className='flex flex-col gap-8'>
            <div className='flex items-center justify-between'>
              <div className='h-12 w-48 bg-muted animate-pulse rounded-md' />
              <div className='h-10 w-24 bg-muted animate-pulse rounded-md' />
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
              {[...Array(8)].map((_, i) => (
                <div key={i} className='h-[400px] bg-muted animate-pulse rounded-xl' />
              ))}
            </div>
          </div>
        }>
          <PropertiesContent />
        </Suspense>
      </main>
    </div>
  );
}
