import Link from 'next/link';
import { LayoutDashboard, List, Users, Banknote } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarItemProps {
  href: string;
  icon: React.ElementType;
  label: string;
  isActive?: boolean;
}

/**
 * Sidebar item component for navigation links.
 *
 * @param {SidebarItemProps} props The properties for the component.
 * @returns {JSX.Element} The rendered component.
 */
function SidebarItem({ href, icon: Icon, label, isActive }: SidebarItemProps) {
  return (
    <Link
      href={href}
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground',
        isActive ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'
      )}
    >
      <Icon className='h-4 w-4' />
      {label}
    </Link>
  );
}

/**
 * Sidebar component for the agent dashboard.
 *
 * @param {Object} props Component properties.
 * @param {string} [props.className] Optional class name for styling.
 * @returns {JSX.Element} The rendered component.
 */
export function AgentSidebar({ className }: { className?: string }) {
  return (
    <nav aria-label='agent-sidebar' className={cn('flex h-full w-64 flex-col border-r bg-card', className)}>
      <div className='flex h-16 items-center px-6'>
        <Link href='/' className='flex items-center gap-2 font-bold text-xl'>
          <span>LuxeEstate</span>
        </Link>
      </div>
      <div className='flex-1 overflow-auto py-4'>
        <div className='grid gap-1 px-2'>
          <SidebarItem href='/agent/dashboard' icon={LayoutDashboard} label='Dashboard' isActive />
          <SidebarItem href='/agent/listings' icon={List} label='Listings' />
          <SidebarItem href='/agent/tenants' icon={Users} label='Tenants' />
          <SidebarItem href='/agent/finance' icon={Banknote} label='Finance' />
        </div>
      </div>
    </nav>
  );
}
