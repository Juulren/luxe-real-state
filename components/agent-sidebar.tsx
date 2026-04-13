"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, List, Users, Banknote, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useActiveSection } from '@/hooks/use-active-section';

interface SidebarItemProps {
  href: string;
  icon: React.ElementType;
  label: string;
  isActive: boolean;
}

/**
 * Sidebar item component for navigation links.
 * Refined for Luxe aesthetic.
 */
function SidebarItem({ href, icon: Icon, label, isActive }: SidebarItemProps) {
  return (
    <Link
      href={href}
      className={cn(
        'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold tracking-wide transition-all group',
        isActive 
          ? 'bg-mosque text-white shadow-lg shadow-mosque/20' 
          : 'text-nordic-muted hover:bg-mosque/5 hover:text-mosque'
      )}
    >
      <Icon data-icon="inline-start" className={cn('size-5 transition-colors', isActive ? 'text-white' : 'text-mosque/60 group-hover:text-mosque')} />
      {label}
    </Link>
  );
}

/**
 * Sidebar component for the agent dashboard.
 * Refined for Luxe aesthetic.
 */
export function AgentSidebar({ className }: { className?: string }) {
  const menuItems = [
    { href: '/agent/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/agent/dashboard#listings', icon: List, label: 'My Listings' },
    { href: '/dashboard/favorites', icon: Users, label: 'Interests' },
    { href: '/agent/dashboard#stats', icon: Banknote, label: 'Performance' },
  ];

  const isActive = useActiveSection(menuItems.map(i => i.href));

  return (
    <nav aria-label='agent-sidebar' className={cn('flex h-full w-64 flex-col bg-white dark:bg-card overflow-hidden border-r border-nordic-dark/5', className)}>
      <div className='p-8'>
        <Link href='/' className='flex items-center gap-2 font-bold text-xl tracking-tight group text-nordic-dark dark:text-white'>
          <div className="size-8 bg-nordic-dark rounded-lg flex items-center justify-center text-white transition-transform group-hover:scale-105">
            <LayoutGrid data-icon="inline-start" className="size-5" />
          </div>
          <span>LuxeEstate</span>
        </Link>
      </div>
      
      <div className='flex-1 overflow-auto px-4 pb-8'>
        <div className='flex flex-col gap-2'>
          <div className="px-4 mb-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-nordic-muted/40">Menu</span>
          </div>
          {menuItems.map((item) => (
            <SidebarItem 
              key={item.href} 
              {...item} 
              isActive={isActive(item.href)} 
            />
          ))}
        </div>
      </div>

      <div className="p-6 border-t border-nordic-dark/5">
        <div className="bg-clear-day dark:bg-white/5 p-4 rounded-2xl border border-nordic-dark/5">
          <p className="text-xs font-bold text-nordic-dark dark:text-white mb-1">Agent Support</p>
          <p className="text-[10px] text-nordic-muted leading-relaxed">Need help with your listings? Contact our priority desk.</p>
          <button className="mt-3 text-[10px] font-bold text-mosque uppercase tracking-widest hover:underline cursor-pointer">Get Help</button>
        </div>
      </div>
    </nav>
  );
}
