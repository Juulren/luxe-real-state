"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, List, Users, Banknote, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarItemProps {
  href: string;
  icon: React.ElementType;
  label: string;
}

/**
 * Sidebar item component for navigation links.
 * Refined for Luxe aesthetic.
 */
function SidebarItem({ href, icon: Icon, label }: SidebarItemProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold tracking-wide transition-all group',
        isActive 
          ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
          : 'text-muted-foreground hover:bg-primary/5 hover:text-primary'
      )}
    >
      <Icon data-icon="inline-start" className={cn('size-5 transition-colors', isActive ? 'text-primary-foreground' : 'text-primary/60 group-hover:text-primary')} />
      {label}
    </Link>
  );
}

/**
 * Sidebar component for the agent dashboard.
 * Refined for Luxe aesthetic.
 */
export function AgentSidebar({ className }: { className?: string }) {
  return (
    <nav aria-label='agent-sidebar' className={cn('flex h-full w-64 flex-col bg-card overflow-hidden border-r', className)}>
      <div className='p-8'>
        <Link href='/' className='flex items-center gap-2 font-bold text-xl tracking-tight group'>
          <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground transition-transform group-hover:scale-105">
            <LayoutGrid data-icon="inline-start" className="size-5" />
          </div>
          <span>LuxeEstate</span>
        </Link>
      </div>
      
      <div className='flex-1 overflow-auto px-4 pb-8'>
        <div className='flex flex-col gap-2'>
          <div className="px-4 mb-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/40">Menu</span>
          </div>
          <SidebarItem href='/agent/dashboard' icon={LayoutDashboard} label='Dashboard' />
          <SidebarItem href='/agent/dashboard' icon={List} label='My Listings' />
          <SidebarItem href='/dashboard/favorites' icon={Users} label='Interests' />
          <SidebarItem href='/agent/dashboard' icon={Banknote} label='Portfolio' />
        </div>
      </div>

      <div className="p-6 border-t">
        <div className="bg-accent/50 p-4 rounded-2xl border">
          <p className="text-xs font-bold text-foreground/70 mb-1">Agent Support</p>
          <p className="text-[10px] text-muted-foreground leading-relaxed">Need help with your listings? Contact our priority desk.</p>
          <button className="mt-3 text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">Get Help</button>
        </div>
      </div>
    </nav>
  );
}
