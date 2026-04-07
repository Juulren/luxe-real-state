'use client';

import Link from 'next/link';
import { FiltersModal } from '@/components/filters-modal';
import { Suspense } from 'react';

/**
 * Temporary test page to verify Phase 4: Refinement & Mobile Optimization.
 */
export default function TestFiltersPage() {
  return (
    <div className='p-8 space-y-8 max-w-4xl mx-auto'>
      <h1 className='text-3xl font-bold'>Final Verification Page</h1>
      
      <section className='space-y-4 p-6 border rounded-xl bg-slate-50'>
        <h2 className='text-xl font-bold'>1. Accessibility & Keyboard Nav</h2>
        <p className='text-sm text-muted-foreground'>
          Verify that you can navigate the filters modal using only your keyboard (Tab, Enter, Arrow keys).
        </p>
        <Suspense fallback={<div className="h-10 w-24 bg-muted animate-pulse rounded-md" />}>
          <FiltersModal />
        </Suspense>
      </section>

      <section className='space-y-4 p-6 border rounded-xl bg-slate-50'>
        <h2 className='text-xl font-bold'>2. Mobile Layout Check</h2>
        <p className='text-sm text-muted-foreground'>
          Open this page on a mobile device or use browser dev tools to simulate a small screen.
          The modal should have a scrollbar and the content should be easily readable.
        </p>
      </section>

      <div className='flex gap-4'>
        <Link href='/' className='bg-primary text-white px-6 py-2 rounded-lg font-semibold'>
          Home Page
        </Link>
        <Link href='/properties' className='bg- Nord-6/10 border border- Nord-4 text- Nord-0 px-6 py-2 rounded-lg font-semibold'>
          Search Results
        </Link>
      </div>

      <div className='bg-green-50 p-4 rounded-lg border border-green-200'>
        <h3 className='font-semibold text-green-800'>Final Checklist:</h3>
        <ul className='list-disc list-inside text-sm text-green-700 mt-2 space-y-1'>
          <li>All components have aria-labels.</li>
          <li>Modal content is scrollable on small screens.</li>
          <li>Full test suite passes (67 tests).</li>
          <li>Bug in deleteProperty is fixed.</li>
        </ul>
      </div>
    </div>
  );
}
