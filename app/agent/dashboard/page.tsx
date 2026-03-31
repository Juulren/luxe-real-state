import { fetchDashboardStats } from '@/lib/user-actions'
import { AgentStats } from '@/components/agent-stats'

export default async function AgentDashboardPage() {
  const stats = await fetchDashboardStats()

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Properties</h1>
        <p className="text-muted-foreground mt-1">
          Manage your portfolio and track performance.
        </p>
      </div>

      <AgentStats stats={stats} />
      
      {/* Rest of the dashboard content will be implemented in subsequent phases */}
    </div>
  )
}
