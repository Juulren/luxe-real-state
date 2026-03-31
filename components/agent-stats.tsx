import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, CheckCircle2, Clock } from 'lucide-react';

interface AgentStatsProps {
  stats: {
    total: number;
    active: number;
    pending: number;
  };
}

/**
 * Component to display agent dashboard statistics.
 * 
 * @param {AgentStatsProps} props - Component props.
 * @returns {JSX.Element} The rendered statistics cards.
 */
export function AgentStats({ stats }: AgentStatsProps) {
  return (
    <div className='grid gap-4 md:grid-cols-3'>
      <Card className='border border-primary/10 shadow-sm'>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
          <CardTitle className='text-sm font-medium text-muted-foreground uppercase tracking-wider'>
            Total Listings
          </CardTitle>
          <div className='h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary'>
            <Building2 className='h-4 w-4' />
          </div>
        </CardHeader>
        <CardContent>
          <div className='text-2xl font-bold'>{stats.total}</div>
          <p className='text-xs text-muted-foreground mt-1'>
            Total properties in portfolio
          </p>
        </CardContent>
      </Card>
      
      <Card className='border border-primary/10 shadow-sm'>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
          <CardTitle className='text-sm font-medium text-muted-foreground uppercase tracking-wider'>
            Active Properties
          </CardTitle>
          <div className='h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-primary'>
            <CheckCircle2 className='h-4 w-4' />
          </div>
        </CardHeader>
        <CardContent>
          <div className='text-2xl font-bold'>{stats.active}</div>
          <p className='text-xs text-muted-foreground mt-1'>
            Currently listed and active
          </p>
        </CardContent>
      </Card>

      <Card className='border border-primary/10 shadow-sm'>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
          <CardTitle className='text-sm font-medium text-muted-foreground uppercase tracking-wider'>
            Pending Sale
          </CardTitle>
          <div className='h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600'>
            <Clock className='h-4 w-4' />
          </div>
        </CardHeader>
        <CardContent>
          <div className='text-2xl font-bold'>{stats.pending}</div>
          <p className='text-xs text-muted-foreground mt-1'>
            Under offer or contract
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
