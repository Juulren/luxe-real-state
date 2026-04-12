"use client"

import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { SocialLoginButtons } from "./social-login-buttons"
import { LayoutGrid } from 'lucide-react'

interface AuthModalsProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  defaultView?: "login" | "signup"
}

export function AuthModals({ isOpen, onOpenChange, defaultView = "login" }: AuthModalsProps) {
  const [view, setView] = React.useState<"login" | "signup">(defaultView)

  // Sync internal view state with prop when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setView(defaultView)
    }
  }, [isOpen, defaultView])

  const isLogin = view === "login"

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md border-none shadow-soft rounded-[2.5rem] p-0 overflow-hidden bg-white">
        <div className="p-8 md:p-12">
          <DialogHeader className="space-y-4 text-center">
            <div className="mx-auto w-12 h-12 bg-mosque rounded-2xl flex items-center justify-center text-white mb-2 shadow-lg shadow-mosque/20">
              <LayoutGrid className="h-6 w-6" />
            </div>
            <DialogTitle className="text-3xl font-light tracking-tight text-nordic-dark">
              {isLogin ? "Welcome back" : "Create an account"}
            </DialogTitle>
            <DialogDescription className="text-nordic-muted font-light text-base leading-relaxed">
              {isLogin 
                ? "Sign in to access your curated collection of premium properties." 
                : "Join the most exclusive real estate community in the world."}
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-10">
            <SocialLoginButtons columns={1} />
          </div>

          <div className="text-center text-sm">
            {isLogin ? (
              <p className="text-nordic-dark/50">
                Don&apos;t have an account?{" "}
                <button 
                  className="text-mosque hover:text-nordic-dark font-bold underline underline-offset-4 decoration-mosque/30 transition-colors"
                  onClick={() => setView("signup")}
                >
                  Sign up for access
                </button>
              </p>
            ) : (
              <p className="text-nordic-dark/50">
                Already part of LuxeEstate?{" "}
                <button 
                  className="text-mosque hover:text-nordic-dark font-bold underline underline-offset-4 decoration-mosque/30 transition-colors"
                  onClick={() => setView("login")}
                >
                  Sign in here
                </button>
              </p>
            )}
          </div>
        </div>
        
        <div className="bg-hint-green/30 px-8 py-4 text-center border-t border-nordic-dark/5">
          <p className="text-[10px] font-bold text-mosque/60 uppercase tracking-[0.2em]">
            Demo Mode: Instant Admin Access Enabled
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
