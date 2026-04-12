"use client"

import * as React from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { UserNav } from './user-nav'
import { Bell, Search, Building2 } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { useSocialAuth } from '@/hooks/use-social-auth'
import { AuthModals } from './auth-modals'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'

export function SiteHeader() {
  const { user } = useSocialAuth()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isAuthModalOpen, setIsAuthModalOpen] = React.useState(false)
  const [authModalView, setAuthModalView] = React.useState<"login" | "signup">("login")

  const isActive = (path: string, status?: string) => {
    if (status) {
      return pathname === path && searchParams.get('status') === status
    }
    return pathname === path
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-nordic-dark/10 bg-background/95 backdrop-blur-md">
      <div className="flex h-20 items-center px-6 lg:px-8 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 font-semibold text-xl tracking-tight mr-12 group text-nordic-dark dark:text-white">
          <div className="size-8 bg-nordic-dark rounded-lg flex items-center justify-center text-white transition-transform group-hover:scale-105">
            <Building2 data-icon="inline-start" className="size-5" />
          </div>
          <span>LuxeEstate</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link 
            href="/properties?status=For Sale" 
            className={cn(
              "py-1 px-1 border-b-2 transition-all",
              isActive('/properties', 'For Sale') 
                ? "text-mosque border-mosque" 
                : "text-nordic-dark/70 border-transparent hover:text-nordic-dark hover:border-nordic-dark/20"
            )}
          >
            Buy
          </Link>
          <Link 
            href="/properties?status=For Rent" 
            className={cn(
              "py-1 px-1 border-b-2 transition-all",
              isActive('/properties', 'For Rent') 
                ? "text-mosque border-mosque" 
                : "text-nordic-dark/70 border-transparent hover:text-nordic-dark hover:border-nordic-dark/20"
            )}
          >
            Rent
          </Link>
          <Link 
            href="/dashboard/properties/add" 
            className={cn(
              "py-1 px-1 border-b-2 transition-all",
              pathname === '/dashboard/properties/add' 
                ? "text-mosque border-mosque" 
                : "text-nordic-dark/70 border-transparent hover:text-nordic-dark hover:border-nordic-dark/20"
            )}
          >
            Sell
          </Link>
          <Link 
            href={user ? "/dashboard/favorites" : "/auth/login"} 
            className={cn(
              "py-1 px-1 border-b-2 transition-all",
              pathname === '/dashboard/favorites' 
                ? "text-mosque border-mosque" 
                : "text-nordic-dark/70 border-transparent hover:text-nordic-dark hover:border-nordic-dark/20"
            )}
          >
            Saved Homes
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2 md:gap-5">
          <Button 
            asChild
            variant="ghost" 
            size="icon" 
            className="rounded-full text-nordic-dark/80 hover:text-mosque"
          >
            <Link href="/properties" aria-label="search">
              <Search data-icon="inline-start" className="size-5" />
            </Link>
          </Button>
          
          <Button 
            asChild
            variant="ghost" 
            size="icon" 
            className="rounded-full text-nordic-dark/80 hover:text-mosque relative"
          >
            <Link href="/agent/dashboard" aria-label="notifications">
              <Bell data-icon="inline-start" className="size-5" />
              <span className="absolute top-2.5 right-2.5 size-2 bg-red-500 rounded-full border-2 border-background"></span>
            </Link>
          </Button>
          
          <Separator orientation="vertical" className="h-9 mx-2 opacity-10" />
          
          {user ? (
            <UserNav />
          ) : (
            <div className="flex items-center gap-3">
              <Link 
                href="/auth/login" 
                className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "text-nordic-dark font-medium rounded-full hidden sm:flex")}
              >
                Log In
              </Link>
              <Link 
                href="/auth/signup" 
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }), 
                  "rounded-full px-6 bg-mosque hover:bg-mosque/90 text-white shadow-lg shadow-mosque/20 border-none"
                )}
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
      <AuthModals 
        isOpen={isAuthModalOpen} 
        onOpenChange={setIsAuthModalOpen} 
        defaultView={authModalView}
      />
    </header>
  )
}
