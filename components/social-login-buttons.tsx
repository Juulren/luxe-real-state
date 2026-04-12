"use client"

import { Button } from "@/components/ui/button"
import { useSocialAuth } from "@/hooks/use-social-auth"
import { cn } from "@/lib/utils"
import { Provider } from "@supabase/supabase-js"
import { 
  Github, 
  Linkedin, 
  Facebook, 
  Chrome,
  ArrowRight
} from "lucide-react"

interface SocialLoginButtonsProps {
  columns?: 1 | 2
  className?: string
}

export function SocialLoginButtons({ columns = 1, className }: SocialLoginButtonsProps) {
  const { signIn, loading } = useSocialAuth()

  const providers = [
    { 
      id: "google" as Provider, 
      name: "Google", 
      icon: Chrome,
      color: "hover:bg-red-50 hover:text-red-600 hover:border-red-100" 
    },
    { 
      id: "github" as Provider, 
      name: "GitHub", 
      icon: Github,
      color: "hover:bg-slate-50 hover:text-slate-900 hover:border-slate-200" 
    },
    { 
      id: "linkedin" as Provider, 
      name: "LinkedIn", 
      icon: Linkedin,
      color: "hover:bg-blue-50 hover:text-blue-700 hover:border-blue-100" 
    },
    { 
      id: "facebook" as Provider, 
      name: "Facebook", 
      icon: Facebook,
      color: "hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-100" 
    },
  ]

  return (
    <div className={cn(
      "grid gap-4",
      columns === 2 ? "grid-cols-2" : "grid-cols-1",
      className
    )}>
      {providers.map((provider) => (
        <Button
          key={provider.id}
          variant="outline"
          disabled={!!loading}
          onClick={() => signIn(provider.id)}
          className={cn(
            "h-14 rounded-2xl border-nordic-dark/10 text-nordic-dark font-bold text-sm transition-all group flex items-center justify-between px-6",
            provider.color
          )}
        >
          <div className="flex items-center gap-3">
            <provider.icon className="h-5 w-5 opacity-70 group-hover:opacity-100 transition-opacity" />
            <span>Continue with {provider.name}</span>
          </div>
          <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
        </Button>
      ))}
    </div>
  )
}
