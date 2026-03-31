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
    <div className='flex items-center justify-between px-2 py-4'>
      <div className='text-sm text-muted-foreground'>
        Showing <span className='font-medium text-nordic'>{start}</span> to{' '}
        <span className='font-medium text-nordic'>{end}</span> of{' '}
        <span className='font-medium text-nordic'>{totalCount}</span> results
      </div>
      <div className='flex items-center gap-2'>
        <Button
          variant='outline'
          size='sm'
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className='h-8 px-3'
        >
          <ChevronLeft className='h-4 w-4 mr-1' />
          Previous
        </Button>
        <Button
          variant='outline'
          size='sm'
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className='h-8 px-3'
        >
          Next
          <ChevronRight className='h-4 w-4 ml-1' />
        </Button>
      </div>
    </div>
  );
}
