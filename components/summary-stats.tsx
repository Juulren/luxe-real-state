import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { mockProperties, mockInquiries } from '@/lib/mock-data'
import { Building2, MessageSquare, TrendingUp } from 'lucide-react'

/**
 * Summary statistics component for the dashboard.
 * Refined for Luxe aesthetic.
 */
export function SummaryStats() {
  const totalListings = mockProperties.length
  const activeInquiries = mockInquiries.filter(i => i.status === 'New').length
  const totalValue = mockProperties
    .filter(p => p.status === 'For Sale')
    .reduce((acc, curr) => acc + curr.price, 0)

  const formattedValue = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(totalValue)

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <Card className="border shadow-soft rounded-[2rem] bg-card group hover:border-primary/20 transition-all">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">
            Total Listings
          </CardTitle>
          <div className="size-10 rounded-2xl bg-muted flex items-center justify-center text-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-all">
            <Building2 data-icon="inline-start" className="size-5" />
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <div className="text-3xl font-bold">{totalListings}</div>
          <div className='flex items-center gap-1.5 text-primary font-bold text-[10px] uppercase tracking-wider'>
            <TrendingUp data-icon="inline-start" className="size-3" />
            Active Portfolio
          </div>
        </CardContent>
      </Card>

      <Card className="border shadow-soft rounded-[2rem] bg-card group hover:border-primary/20 transition-all">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">
            New Inquiries
          </CardTitle>
          <div className="size-10 rounded-2xl bg-accent flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
            <MessageSquare data-icon="inline-start" className="size-5" />
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <div className="text-3xl font-bold">{mockInquiries.length}</div>
          <p className="text-xs text-muted-foreground font-light">
            {activeInquiries} unread messages
          </p>
        </CardContent>
      </Card>

      <Card className="border shadow-soft rounded-[2rem] bg-card group hover:border-primary/20 transition-all">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">
            Portfolio Value
          </CardTitle>
          <div className="size-10 rounded-2xl bg-muted flex items-center justify-center text-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-all">
            <TrendingUp data-icon="inline-start" className="size-5" />
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <div className="text-3xl font-bold">{formattedValue}</div>
          <p className="text-xs text-muted-foreground font-light">
            Total assets for sale
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
