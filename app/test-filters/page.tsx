'use client';

import { useFilters } from '@/hooks/use-filters';
import { FiltersModal } from '@/components/filters-modal';

/**
 * Temporary test page to verify Phase 2: Reusable UI Components.
 */
export default function TestFiltersPage() {
  const { filters, clearFilters } = useFilters();

  return (
    <div className='p-8 space-y-8'>
      <h1 className='text-2xl font-bold'>Filter Components Test Page</h1>
      
      <div className='bg-gray-100 p-4 rounded'>
        <h2 className='font-semibold'>Current Filter State (from URL):</h2>
        <pre>{JSON.stringify(filters, null, 2)}</pre>
      </div>

      <div className='space-y-4'>
        <h2 className='font-semibold'>Filters Modal:</h2>
        <FiltersModal />
      </div>

      <div className='pt-4'>
        <button 
          onClick={() => clearFilters()}
          className='bg-red-500 text-white px-4 py-2 rounded'
        >
          Clear All Filters
        </button>
      </div>

      <p className='text-sm text-gray-500 italic'>
        Step 1: Click the 'Filters' button to open the modal.<br />
        Step 2: Adjust location, price, property types, and rooms.<br />
        Step 3: Close the modal and observe the JSON state and URL updates.
      </p>
    </div>
  );
}
