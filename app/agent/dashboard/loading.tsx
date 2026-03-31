import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

/**
 * Loading component for the agent dashboard.
 * @returns The rendered loading skeleton.
 */
export default function Loading() {
  return (
    <div className='flex flex-col gap-8'>
      <div className='flex items-center justify-between'>
        <div className='space-y-2'>
          <Skeleton className='h-10 w-[200px]' />
          <Skeleton className='h-4 w-[300px]' />
        </div>
        <div className='flex items-center gap-3'>
          <Skeleton className='h-9 w-[100px]' />
          <Skeleton className='h-9 w-[160px]' />
        </div>
      </div>

      <div className='grid gap-4 md:grid-cols-3'>
        {[1, 2, 3].map((i) => (
          <Card key={i} className='border border-primary/10 shadow-sm'>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <Skeleton className='h-4 w-[100px]' />
              <Skeleton className='h-8 w-8 rounded-full' />
            </CardHeader>
            <CardContent>
              <Skeleton className='h-8 w-[60px] mb-2' />
              <Skeleton className='h-3 w-[150px]' />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className='space-y-4'>
        <Skeleton className='h-7 w-[150px]' />
        <div className='bg-white rounded-xl shadow-sm border border-primary/10 overflow-hidden'>
          <div className='p-4 border-b'>
             <Skeleton className='h-6 w-full' />
          </div>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className='p-4 border-b flex items-center justify-between'>
              <div className='flex gap-4 items-center'>
                <Skeleton className='h-16 w-24 rounded-lg' />
                <div className='space-y-2'>
                   <Skeleton className='h-4 w-[150px]' />
                   <Skeleton className='h-3 w-[100px]' />
                </div>
              </div>
              <Skeleton className='h-6 w-[80px]' />
              <Skeleton className='h-6 w-[80px]' />
              <div className='flex gap-2'>
                <Skeleton className='h-8 w-8 rounded-lg' />
                <Skeleton className='h-8 w-8 rounded-lg' />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
