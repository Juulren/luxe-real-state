"use client"

import { Button } from "@/components/ui/button"
import { useSocialAuth } from "@/hooks/use-social-auth"
import { cn } from "@/lib/utils"
import { Provider } from "@supabase/supabase-js"
import { 
  Github, 
  Linkedin, 
  Facebook, 
  Chrome 
} from "lucide-react"

interface SocialLoginButtonsProps {
  className?: string
  columns?: 1 | 2
}

export function SocialLoginButtons({ className, columns = 1 }: SocialLoginButtonsProps) {
  const { signIn, isLoading } = useSocialAuth()

  const providers: { id: Provider; name: string; icon: any; variant: "outline" }[] = [
    { 
      id: "google", 
      name: "Google", 
      icon: Chrome,
      variant: "outline"
    },
    { 
      id: "github", 
      name: "GitHub", 
      icon: Github,
      variant: "outline"
    },
    { 
      id: "linkedin_oidc" as Provider, 
      name: "LinkedIn", 
      icon: Linkedin,
      variant: "outline"
    },
    { 
      id: "facebook", 
      name: "Facebook", 
      icon: Facebook,
      variant: "outline"
    }
  ]

  return (
    <div className={cn(
      "grid gap-2", 
      columns === 2 ? "grid-cols-1 sm:grid-cols-2" : "flex flex-col",
      className
    )}>
      {providers.map((provider) => (
        <Button
          key={provider.id}
          variant={provider.variant}
          type="button"
          disabled={isLoading}
          onClick={() => signIn(provider.id)}
          className="w-full"
        >
          <provider.icon data-icon="inline-start" aria-hidden="true" />
          {columns === 1 ? `Continue with ${provider.name}` : provider.name}
        </Button>
      ))}
    </div>
  )
}
