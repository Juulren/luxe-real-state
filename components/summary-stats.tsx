import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { mockProperties, mockInquiries } from '@/lib/mock-data'
import { Building2, MessageSquare, TrendingUp } from 'lucide-react'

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
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Total Listings
          </CardTitle>
          <Building2 className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalListings}</div>
          <p className="text-xs text-muted-foreground mt-1">
            +2 from last month
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Active Inquiries
          </CardTitle>
          <MessageSquare className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{mockInquiries.length}</div>
          <p className="text-xs text-muted-foreground mt-1">
            {activeInquiries} unread messages
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Total Value
          </CardTitle>
          <TrendingUp className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formattedValue}</div>
          <p className="text-xs text-muted-foreground mt-1">
            Properties for sale
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
