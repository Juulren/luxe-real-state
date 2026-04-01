'use client';

import Link from 'next/link';

/**
 * Temporary test page to verify Phase 3: Integration & Entry Points.
 */
export default function TestFiltersPage() {
  return (
    <div className='p-8 space-y-8'>
      <h1 className='text-2xl font-bold'>Integration Test Page</h1>
      
      <div className='grid gap-6 md:grid-cols-3'>
        <div className='p-6 border rounded-xl shadow-sm space-y-4'>
          <h2 className='font-bold text-lg'>1. Home Page Hero</h2>
          <p className='text-sm text-muted-foreground'>
            Verify the search bar and filter button in the hero section.
          </p>
          <Link 
            href='/' 
            className='inline-block bg-primary text-white px-4 py-2 rounded-lg'
          >
            Go to Home
          </Link>
        </div>

        <div className='p-6 border rounded-xl shadow-sm space-y-4'>
          <h2 className='font-bold text-lg'>2. Properties Page</h2>
          <p className='text-sm text-muted-foreground'>
            Verify real-time filtering on the search results page.
          </p>
          <Link 
            href='/properties' 
            className='inline-block bg-primary text-white px-4 py-2 rounded-lg'
          >
            Go to Properties
          </Link>
        </div>

        <div className='p-6 border rounded-xl shadow-sm space-y-4'>
          <h2 className='font-bold text-lg'>3. Agent Dashboard</h2>
          <p className='text-sm text-muted-foreground'>
            Verify server-side filtering for agent property management.
          </p>
          <Link 
            href='/agent/dashboard' 
            className='inline-block bg-primary text-white px-4 py-2 rounded-lg'
          >
            Go to Dashboard
          </Link>
        </div>
      </div>

      <div className='bg- Nord-6/10 p-4 rounded-lg border border-blue-200'>
        <h3 className='font-semibold text-blue-800'>Manual Verification Checklist:</h3>
        <ul className='list-disc list-inside text-sm text-blue-700 mt-2 space-y-1'>
          <li>Search from Home Page -> Navigates to Properties with filters.</li>
          <li>Change filters on Properties Page -> Results update immediately.</li>
          <li>Use Filters on Agent Dashboard -> Page reloads with filtered listings.</li>
          <li>All filter states are reflected in the browser URL.</li>
        </ul>
      </div>
    </div>
  );
}
