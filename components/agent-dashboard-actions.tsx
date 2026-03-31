'use client';

import { Plus, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

/**
 * Component for agent dashboard action buttons.
 * @returns The rendered action buttons.
 */
export function AgentDashboardActions() {
  const router = useRouter();

  return (
    <div className='flex items-center gap-3'>
      <Button variant='outline' className='hidden sm:flex items-center gap-2'>
        <Filter className='h-4 w-4' />
        Filter
      </Button>
      <Button 
        className='rounded-lg px-4 font-semibold flex items-center gap-2'
        onClick={() => router.push('/agent/properties/add')}
      >
        <Plus className='h-5 w-5' />
        Add New Property
      </Button>
    </div>
  );
}
