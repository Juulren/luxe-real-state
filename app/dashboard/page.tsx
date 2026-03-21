import { SummaryStats } from '@/components/summary-stats'

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Property Management Dashboard
      </h1>
      <SummaryStats />
      {/* Dashboard listing overview will go here */}
    </div>
  )
}
