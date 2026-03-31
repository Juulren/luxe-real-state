import { fetchDashboardStats, fetchAgentProperties } from '@/lib/user-actions';
import { AgentStats } from '@/components/agent-stats';
import { AgentPropertyManagement } from '@/components/agent-property-management';
import { AgentDashboardActions } from '@/components/agent-dashboard-actions';

/**
 * Page component for the agent dashboard.
 * @param props - The component props.
 * @returns The rendered page.
 */
export default async function AgentDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;
  const pageSize = 5;

  const stats = await fetchDashboardStats();
  const { data: properties, totalCount } = await fetchAgentProperties({ 
    page: currentPage, 
    pageSize 
  });

  return (
    <div className='flex flex-col gap-8'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-3xl font-bold tracking-tight text-nordic'>My Properties</h1>
          <p className='text-muted-foreground mt-1'>
            Manage your portfolio and track performance.
          </p>
        </div>
        <AgentDashboardActions />
      </div>

      <AgentStats stats={stats} />

      <div className='space-y-4'>
        <div className='flex items-center justify-between'>
          <h2 className='text-xl font-bold text-nordic'>Recent Listings</h2>
        </div>
        
        <AgentPropertyManagement 
          properties={properties}
          totalCount={totalCount}
          currentPage={currentPage}
          pageSize={pageSize}
        />
      </div>
    </div>
  );
}
