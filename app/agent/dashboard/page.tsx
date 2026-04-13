import { fetchDashboardStats, fetchAgentProperties } from '@/lib/user-actions';
import { AgentStats } from '@/components/agent-stats';
import { AgentPropertyManagement } from '@/components/agent-property-management';
import { AgentDashboardActions } from '@/components/agent-dashboard-actions';
import { parseFilters } from '@/lib/filters';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

async function AgentPropertiesContent({ params }: { params: any }) {
  const currentPage = Number(params.page) || 1;
  const pageSize = 5;

  // Convert plain params object to URLSearchParams for parseFilters
  const urlParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach(v => urlParams.append(key, v));
      } else if (value) {
        urlParams.append(key, String(value));
      }
    });
  }

  const filters = parseFilters(urlParams);

  const { data: properties, totalCount } = await fetchAgentProperties({ 
    page: currentPage, 
    pageSize,
    filters
  });

  return (
    <AgentPropertyManagement 
      properties={properties}
      totalCount={totalCount}
      currentPage={currentPage}
      pageSize={pageSize}
    />
  );
}

/**
 * Page component for the agent dashboard.
 * Refined for Luxe aesthetic with proper Suspense boundaries.
 */
export default async function AgentDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ 
    page?: string;
    location?: string;
    minPrice?: string;
    maxPrice?: string;
    beds?: string;
    baths?: string;
    propertyType?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const stats = await fetchDashboardStats();

  return (
    <div className='flex flex-col gap-12'>
      <div className='flex flex-col md:flex-row md:items-end justify-between gap-6'>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="size-2 h-8 bg-mosque rounded-full"></div>
            <h1 className='text-4xl font-light tracking-tight text-nordic-dark dark:text-white'>Agent Dashboard</h1>
          </div>
          <p className='text-nordic-muted font-light max-w-xl'>
            Manage your exclusive property portfolio and track performance metrics.
          </p>
        </div>
        <Suspense fallback={<Skeleton className="h-12 w-48 rounded-full" />}>
          <AgentDashboardActions />
        </Suspense>
      </div>

      <div id="stats" className="scroll-mt-32">
        <AgentStats stats={stats} />
      </div>

      <div id="listings" className='flex flex-col gap-8 scroll-mt-32'>
        <div className='flex items-center gap-3'>
          <div className="size-1.5 h-6 bg-mosque/40 rounded-full"></div>
          <h2 className='text-2xl font-light text-nordic-dark dark:text-white'>Recent Listings</h2>
        </div>
        
        <Suspense fallback={<Skeleton className="h-96 w-full rounded-[2rem]" />}>
          <AgentPropertiesContent params={params} />
        </Suspense>
      </div>
    </div>
  );
}
