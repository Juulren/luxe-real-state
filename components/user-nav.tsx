"use client"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import Link from 'next/link'
import { LayoutDashboard, LogOut, User, Settings, Heart } from 'lucide-react'
import { useSocialAuth } from '@/hooks/use-social-auth'
import { Button } from '@/components/ui/button'

/**
 * User navigation dropdown for the header.
 * Refined for Luxe aesthetic.
 */
export function UserNav() {
  const { signOut, user } = useSocialAuth()
  
  const initials = user?.email?.split('@')[0].substring(0, 2).toUpperCase() || 'AR'
  const name = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          className="relative size-10 rounded-full p-0 border hover:ring-2 hover:ring-primary/20 transition-all overflow-hidden" 
        >
          <Avatar className="size-10">
            <AvatarImage src={user?.user_metadata?.avatar_url} alt={name} className="object-cover" />
            <AvatarFallback className="bg-primary text-primary-foreground font-bold text-xs">{initials}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64 border shadow-soft rounded-2xl p-2" align="end">
        <DropdownMenuLabel className="font-normal p-4">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-bold">{name}</p>
            <p className="text-xs font-light text-muted-foreground truncate">
              {user?.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup className="py-2">
          <DropdownMenuItem asChild>
            <Link href="/agent/dashboard" className="cursor-pointer flex items-center w-full px-3 py-2 rounded-xl hover:bg-primary/5 hover:text-primary transition-colors">
              <LayoutDashboard data-icon="inline-start" className="mr-3 size-4 opacity-70" />
              <span className="text-sm font-medium">Agent Dashboard</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/profile" className="cursor-pointer flex items-center w-full px-3 py-2 rounded-xl hover:bg-primary/5 hover:text-primary transition-colors">
              <User data-icon="inline-start" className="mr-3 size-4 opacity-70" />
              <span className="text-sm font-medium">Your Profile</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/dashboard/favorites" className="cursor-pointer flex items-center w-full px-3 py-2 rounded-xl hover:bg-primary/5 hover:text-primary transition-colors">
              <Heart data-icon="inline-start" className="mr-3 size-4 opacity-70" />
              <span className="text-sm font-medium">Saved Properties</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/profile" className="cursor-pointer flex items-center w-full px-3 py-2 rounded-xl hover:bg-primary/5 hover:text-primary transition-colors">
              <Settings data-icon="inline-start" className="mr-3 size-4 opacity-70" />
              <span className="text-sm font-medium">Settings</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <div className="p-2">
          <Button 
            variant="ghost"
            onClick={() => signOut()}
            className="flex items-center justify-start w-full px-3 py-2 rounded-xl text-destructive hover:bg-destructive/5 text-sm font-bold transition-colors h-auto"
          >
            <LogOut data-icon="inline-start" className="mr-3 size-4" />
            <span>Log out</span>
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
