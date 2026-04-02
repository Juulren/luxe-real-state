"use client"

import * as React from 'react'
import Link from 'next/link'
import { UserNav } from './user-nav'
import { Bell, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useSocialAuth } from '@/hooks/use-social-auth'
import { AuthModals } from './auth-modals'

export function SiteHeader() {
  const { user } = useSocialAuth()
  const [isAuthModalOpen, setIsAuthModalOpen] = React.useState(false)
  const [authModalView, setAuthModalView] = React.useState<"login" | "signup">("login")

  const openLogin = () => {
    setAuthModalView("login")
    setIsAuthModalOpen(true)
  }

  const openSignup = () => {
    setAuthModalView("signup")
    setIsAuthModalOpen(true)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center px-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl mr-10">
          <span>LuxeEstate</span>
        </Link>
        <nav className="flex items-center gap-8 text-sm font-medium">
          <Link href="/buy" className="text-primary border-b-2 border-primary py-5">Buy</Link>
          <Link href="/rent" className="text-muted-foreground hover:text-foreground py-5 transition-colors">Rent</Link>
          <Link href="/sell" className="text-muted-foreground hover:text-foreground py-5 transition-colors">Sell</Link>
          <Link href="/saved" className="text-muted-foreground hover:text-foreground py-5 transition-colors">Saved Homes</Link>
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <Button variant="ghost" size="icon" aria-label="search">
            <Search className="h-5 w-5 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="notifications">
            <Bell className="h-5 w-5 text-muted-foreground" />
          </Button>
          
          {user ? (
            <UserNav />
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={openLogin}>
                Log In
              </Button>
              <Button onClick={openSignup}>
                Sign Up
              </Button>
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
