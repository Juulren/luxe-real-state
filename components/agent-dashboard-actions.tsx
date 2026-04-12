'use client';

import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { FiltersModal } from './filters-modal';

/**
 * Component for agent dashboard action buttons.
 * @returns The rendered action buttons.
 */
export function AgentDashboardActions() {
  const router = useRouter();

  return (
    <div className='flex items-center gap-3'>
      <FiltersModal />
      <Button 
        className='rounded-lg px-4 font-semibold flex items-center gap-2'
        onClick={() => router.push('/dashboard/properties/add')}
      >
        <Plus className='h-5 w-5' />
        Add New Property
      </Button>
    </div>
  );
}
