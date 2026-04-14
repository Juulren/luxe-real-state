"use client"

import { Button } from "@/components/ui/button"
import { useSocialAuth } from "@/hooks/use-social-auth"
import { cn } from "@/lib/utils"
import { Provider } from "@supabase/supabase-js"
import { 
  Github, 
  ArrowRight
} from "lucide-react"

interface SocialLoginButtonsProps {
  className?: string
}

export function SocialLoginButtons({ className }: SocialLoginButtonsProps) {
  const { signIn, loading } = useSocialAuth()

  const provider = { 
    id: "github" as Provider, 
    name: "GitHub", 
    icon: Github,
    color: "hover:bg-slate-50 hover:text-slate-900 hover:border-slate-200" 
  }

  return (
    <div className={cn("grid gap-4", className)}>
      <Button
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
    </div>
  )
}
