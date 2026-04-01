'use client';

import { SiteHeader } from '@/components/site-header';
import { PropertyGrid } from '@/components/property-grid';
import { mockProperties } from '@/lib/mock-data';
import { useFilters } from '@/hooks/use-filters';
import { FiltersModal } from '@/components/filters-modal';

/**
 * Search results page.
 */
export default function PropertiesPage() {
  const { filters } = useFilters();

  return (
    <div className='min-h-screen bg-background'>
      <SiteHeader />
      <main className='container mx-auto px-8 py-12'>
        <div className='flex flex-col gap-8'>
          <div className='flex items-center justify-between'>
            <h1 className='text-3xl font-bold font-heading'>Properties</h1>
            <FiltersModal />
          </div>
          
          <PropertyGrid properties={mockProperties} />
        </div>
      </main>
    </div>
  );
}
