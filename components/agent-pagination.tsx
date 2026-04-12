'use client';

import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

interface AgentPaginationProps {
  currentPage: number;
  pageSize: number;
  totalCount: number;
}

/**
 * Pagination component for agent dashboard.
 * @param props - The component props.
 * @returns The rendered pagination.
 */
export function AgentPagination({ 
  currentPage, 
  pageSize, 
  totalCount
}: AgentPaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const totalPages = Math.ceil(totalCount / pageSize);
  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalCount);

  if (totalCount === 0) return null;

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  const handlePageChange = (page: number) => {
    router.push(createPageURL(page));
  };

  return (
    <div className='flex items-center justify-between px-2 py-6'>
      <div className='text-sm text-muted-foreground'>
        Showing <span className='font-medium text-foreground'>{start}</span> to{' '}
        <span className='font-medium text-foreground'>{end}</span> of{' '}
        <span className='font-medium text-foreground'>{totalCount}</span> results
      </div>
      <div className='flex items-center gap-2'>
        <Button
          variant='outline'
          size='sm'
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className='rounded-xl h-9 px-4 border-muted hover:bg-muted transition-all'
        >
          <ChevronLeft data-icon="inline-start" className='size-4' />
          Previous
        </Button>
        <Button
          variant='outline'
          size='sm'
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className='rounded-xl h-9 px-4 border-muted hover:bg-muted transition-all'
        >
          Next
          <ChevronRight data-icon="inline-end" className='size-4' />
        </Button>
      </div>
    </div>
  );
}
