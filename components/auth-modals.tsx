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
import { Separator } from "@/components/ui/separator"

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
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-heading text-center">
            {isLogin ? "Welcome back" : "Create an account"}
          </DialogTitle>
          <DialogDescription className="text-center">
            {isLogin 
              ? "Sign in to manage your properties and favorites." 
              : "Join LuxeEstate to find and save your dream homes."}
          </DialogDescription>
        </DialogHeader>
        
        <div className="py-6">
          <SocialLoginButtons columns={2} />
        </div>

        <div className="relative mb-4">
          <div className="absolute inset-0 flex items-center">
            <Separator className="w-full" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or continue with email
            </span>
          </div>
        </div>

        <div className="text-center text-sm text-muted-foreground">
          {isLogin ? (
            <p>
              Don't have an account?{" "}
              <button 
                className="text-primary hover:underline font-medium"
                onClick={() => setView("signup")}
              >
                Sign up
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <button 
                className="text-primary hover:underline font-medium"
                onClick={() => setView("login")}
              >
                Log in
              </button>
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
