'use client';

import { useFilters } from '@/hooks/use-filters';

/**
 * Temporary test page to verify Phase 1: Filter Logic & State Management.
 */
export default function TestFiltersPage() {
  const { filters, setFilters, clearFilters } = useFilters();

  return (
    <div className='p-8 space-y-4'>
      <h1 className='text-2xl font-bold'>Filter Logic Test Page</h1>
      
      <div className='bg-gray-100 p-4 rounded'>
        <h2 className='font-semibold'>Current Filter State (from URL):</h2>
        <pre>{JSON.stringify(filters, null, 2)}</pre>
      </div>

      <div className='flex gap-2'>
        <button 
          onClick={() => setFilters({ location: 'London' })}
          className='bg-blue-500 text-white px-4 py-2 rounded'
        >
          Set Location to London
        </button>
        <button 
          onClick={() => setFilters({ minPrice: 100000 })}
          className='bg-green-500 text-white px-4 py-2 rounded'
        >
          Set Min Price to 100k
        </button>
        <button 
          onClick={() => clearFilters()}
          className='bg-red-500 text-white px-4 py-2 rounded'
        >
          Clear All Filters
        </button>
      </div>

      <p className='text-sm text-gray-500 italic'>
        Tip: Observe how the URL in your browser changes when you click the buttons.
      </p>
    </div>
  );
}
