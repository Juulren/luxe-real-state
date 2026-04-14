"use client"

import { Bell, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useSocialAuth } from '@/hooks/use-social-auth'

import { useFilters } from '@/hooks/use-filters'

/**
 * Header component for dashboards.
 * Refined for Luxe aesthetic.
 */
export function DashboardHeader() {
  const { user } = useSocialAuth()
  const { filters, setFilters, submitFilters } = useFilters()
  
  const initials = user?.email?.split('@')[0].substring(0, 2).toUpperCase() || 'AR'
  const name = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'
  const role = user?.user_metadata?.role || 'Property Agent'

  return (
    <div className="flex h-16 w-full items-center justify-between">
      <div className="relative w-full max-w-lg group">
        <Search data-icon="inline-start" className="absolute left-4 top-3.5 size-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
        <Input
          type="search"
          placeholder="Search by property name, features..."
          className="w-full bg-card border pl-11 h-11 rounded-xl shadow-sm focus-visible:ring-primary/20"
          aria-label="search"
          value={filters.search || ''}
          onChange={(e) => setFilters({ search: e.target.value })}
          onKeyDown={(e) => e.key === 'Enter' && submitFilters()}
        />
      </div>
      
      <div className="flex items-center gap-6">
        <Button variant="ghost" size="icon" aria-label="notifications" className="relative size-11 rounded-xl hover:bg-primary/5 hover:text-primary transition-all">
          <Bell data-icon="inline-start" className="size-5" />
          <span className="absolute top-3 right-3 flex size-2 rounded-full bg-primary border-2 border-background" />
        </Button>
        
        <div className="flex items-center gap-4 border-l pl-6 h-10">
          <div className="hidden sm:flex flex-col items-end gap-0.5">
            <span className="text-sm font-bold">{name}</span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary">{role}</span>
          </div>
          <Avatar className="size-10 border shadow-md ring-1 ring-primary/5">
            <AvatarImage src={user?.user_metadata?.avatar_url} alt={name} className="object-cover" />
            <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">{initials}</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  )
}
