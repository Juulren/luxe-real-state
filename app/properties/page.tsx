'use client';

import * as React from 'react';
import { Suspense } from 'react';
import { SiteHeader } from '@/components/site-header';
import { PropertyGrid } from '@/components/property-grid';
import { Property } from '@/lib/mock-data';
import { useFilters } from '@/hooks/use-filters';
import { FiltersModal } from '@/components/filters-modal';
import { fetchProperties } from '@/lib/user-actions';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, SearchX } from 'lucide-react';
import { Input } from '@/components/ui/input';

/**
 * Inner component that uses filters.
 */
function PropertiesContent() {
  const { filters, setFilters } = useFilters();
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
    <div className='flex flex-col gap-10'>
      <div className='flex flex-col md:flex-row md:items-end justify-between gap-6'>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="size-2 h-8 bg-primary rounded-full"></div>
            <h1 className='text-4xl font-light'>Properties</h1>
          </div>
          <p className='text-muted-foreground font-light'>
            {loading ? 'Finding your perfect match...' : `${properties.length} exclusive listings found`}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative group w-full sm:w-80">
            <Search data-icon="inline-start" className="absolute left-4 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input
              type="text"
              placeholder="Search by name..."
              value={filters.search || ''}
              onChange={(e) => setFilters({ search: e.target.value })}
              className="h-10 pl-10 pr-4 rounded-xl border-border bg-card shadow-sm focus-visible:ring-primary/20 font-light"
            />
          </div>
          <div className="bg-card p-1 rounded-2xl shadow-sm border flex items-center shrink-0">
            <FiltersModal />
          </div>
        </div>
      </div>
      
      {loading ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex flex-col gap-4">
              <Skeleton className='aspect-[4/3] w-full rounded-2xl' />
              <div className="flex flex-col gap-2">
                <Skeleton className='h-6 w-2/3' />
                <Skeleton className='h-4 w-1/3' />
              </div>
            </div>
          ))}
        </div>
      ) : properties.length > 0 ? (
        <PropertyGrid properties={properties} />
      ) : (
        <div className="py-32 text-center bg-card rounded-[2.5rem] border shadow-soft flex flex-col items-center">
          <div className="size-20 bg-accent rounded-full flex items-center justify-center mb-6">
            <SearchX className="size-10 text-primary" />
          </div>
          <h3 className="text-2xl font-light">No properties match your search</h3>
          <p className="text-muted-foreground mt-2 max-w-xs mx-auto font-light">
            Try adjusting your filters or search terms to find what you&apos;re looking for.
          </p>
        </div>
      )}
    </div>
  );
}

/**
 * Search results page with Suspense boundary.
 * Refined for Luxe aesthetic.
 */
export default function PropertiesPage() {
  return (
    <div className='min-h-screen bg-background text-foreground'>
      <SiteHeader />
      <main className='max-w-7xl mx-auto px-6 lg:px-12 py-16'>
        <Suspense fallback={
          <div className='flex flex-col gap-10'>
            <div className='flex items-end justify-between'>
              <div className="flex flex-col gap-2">
                <Skeleton className='h-10 w-48' />
                <Skeleton className='h-4 w-32' />
              </div>
              <Skeleton className='h-12 w-24 rounded-2xl' />
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex flex-col gap-4">
                  <Skeleton className='aspect-[4/3] w-full rounded-2xl' />
                  <div className="flex flex-col gap-2">
                    <Skeleton className='h-6 w-2/3' />
                    <Skeleton className='h-4 w-1/3' />
                  </div>
                </div>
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
