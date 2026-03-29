import Link from 'next/link'
import { LayoutDashboard, List, MessageSquare, Settings, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SidebarItemProps {
  href: string
  icon: React.ElementType
  label: string
  isActive?: boolean
}

function SidebarItem({ href, icon: Icon, label, isActive }: SidebarItemProps) {
  return (
    <Link
      href={href}
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground',
        isActive ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  )
}

export function DashboardSidebar({ className }: { className?: string }) {
  return (
    <nav aria-label="sidebar" className={cn("flex h-full w-64 flex-col border-r bg-card", className)}>
      <div className="flex h-16 items-center px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <span>LuxeEstate</span>
        </Link>
      </div>
      <div className="flex-1 overflow-auto py-4">
        <div className="grid gap-1 px-2">
          <SidebarItem href="/dashboard" icon={LayoutDashboard} label="Dashboard" isActive />
          <SidebarItem href="/dashboard/listings" icon={List} label="Listings" />
          <SidebarItem href="/dashboard/favorites" icon={Heart} label="Favorites" />
          <SidebarItem href="/dashboard/inquiries" icon={MessageSquare} label="Inquiries" />
          <SidebarItem href="/dashboard/settings" icon={Settings} label="Settings" />
        </div>
      </div>
    </nav>
  )
}
