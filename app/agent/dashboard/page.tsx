import { fetchDashboardStats, fetchAgentProperties } from '@/lib/user-actions'
import { AgentStats } from '@/components/agent-stats'
import { AgentPropertyList } from '@/components/agent-property-list'
import { AgentPagination } from '@/components/agent-pagination'
import Link from 'next/link'
import { Plus, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function AgentDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const { page } = await searchParams
  const currentPage = Number(page) || 1
  const pageSize = 5

  const stats = await fetchDashboardStats()
  const { data: properties, totalCount } = await fetchAgentProperties({ 
    page: currentPage, 
    pageSize 
  })

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-nordic">My Properties</h1>
          <p className="text-muted-foreground mt-1">
            Manage your portfolio and track performance.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="hidden sm:flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button className="rounded-lg px-4 font-semibold flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Add New Property
          </Button>
        </div>
      </div>

      <AgentStats stats={stats} />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-nordic">Recent Listings</h2>
        </div>
        
        <AgentPropertyList properties={properties} />
        
        <AgentPagination 
          currentPage={currentPage}
          pageSize={pageSize}
          totalCount={totalCount}
          onPageChange={() => {}} // Note: Client-side navigation handled by Link or router
        />
      </div>
    </div>
  )
}
