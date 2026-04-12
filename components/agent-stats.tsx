import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, CheckCircle2, Clock, TrendingUp } from 'lucide-react';

interface AgentStatsProps {
  stats: {
    total: number;
    active: number;
    pending: number;
  };
}

/**
 * Component to display agent dashboard statistics.
 * Refined for Luxe aesthetic.
 */
export function AgentStats({ stats }: AgentStatsProps) {
  return (
    <div className='grid gap-6 md:grid-cols-3'>
      <Card className='border border-nordic-dark/5 shadow-soft rounded-[2rem] bg-white dark:bg-card group hover:border-mosque/20 transition-all'>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-4'>
          <CardTitle className='text-[10px] font-bold text-nordic-muted uppercase tracking-[0.2em]'>
            Total Listings
          </CardTitle>
          <div className='size-10 rounded-xl bg-nordic-dark/[0.03] dark:bg-white/5 flex items-center justify-center text-nordic-dark dark:text-white group-hover:bg-mosque group-hover:text-white transition-all'>
            <Building2 data-icon="inline-start" className='size-5' />
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <div className='text-3xl font-bold text-nordic-dark dark:text-white'>{stats.total}</div>
          <div className='flex items-center gap-1.5 text-mosque font-bold text-[10px] uppercase tracking-wider'>
            <TrendingUp data-icon="inline-start" className="size-3" />
            +2 this month
          </div>
        </CardContent>
      </Card>
      
      <Card className='border border-nordic-dark/5 shadow-soft rounded-[2rem] bg-white dark:bg-card group hover:border-mosque/20 transition-all'>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-4'>
          <CardTitle className='text-[10px] font-bold text-nordic-muted uppercase tracking-[0.2em]'>
            Active Status
          </CardTitle>
          <div className='size-10 rounded-xl bg-mosque/5 flex items-center justify-center text-mosque group-hover:bg-mosque group-hover:text-white transition-all'>
            <CheckCircle2 data-icon="inline-start" className='size-5' />
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <div className='text-3xl font-bold text-nordic-dark dark:text-white'>{stats.active}</div>
          <p className='text-xs text-nordic-muted font-medium'>
            Currently listed and active
          </p>
        </CardContent>
      </Card>

      <Card className='border border-nordic-dark/5 shadow-soft rounded-[2rem] bg-white dark:bg-card group hover:border-mosque/20 transition-all'>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-4'>
          <CardTitle className='text-[10px] font-bold text-nordic-muted uppercase tracking-[0.2em]'>
            Pending Deals
          </CardTitle>
          <div className='size-10 rounded-xl bg-orange-500/5 flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all'>
            <Clock data-icon="inline-start" className='size-5' />
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <div className='text-3xl font-bold text-nordic-dark dark:text-white'>{stats.pending}</div>
          <p className='text-xs text-nordic-muted font-medium'>
            Under offer or contract
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
