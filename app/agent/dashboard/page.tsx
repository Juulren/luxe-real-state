import { fetchDashboardStats, fetchAgentProperties } from '@/lib/user-actions'
import { AgentStats } from '@/components/agent-stats'
import { AgentPropertyList } from '@/components/agent-property-list'

export default async function AgentDashboardPage() {
  const stats = await fetchDashboardStats()
  const { data: properties } = await fetchAgentProperties({ page: 1, pageSize: 5 })

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-nordic">My Properties</h1>
        <p className="text-muted-foreground mt-1">
          Manage your portfolio and track performance.
        </p>
      </div>

      <AgentStats stats={stats} />

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-nordic">Recent Listings</h2>
        <AgentPropertyList properties={properties} />
      </div>
      
      {/* Rest of the dashboard content will be implemented in subsequent phases */}
    </div>
  )
}
