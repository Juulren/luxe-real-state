"use client"

import { Button } from "@/components/ui/button"
import { useSocialAuth } from "@/hooks/use-social-auth"
import { cn } from "@/lib/utils"
import { 
  Github, 
  Linkedin, 
  Facebook, 
  Chrome 
} from "lucide-react"

interface SocialLoginButtonsProps {
  className?: string
}

export function SocialLoginButtons({ className }: SocialLoginButtonsProps) {
  const { login, isLoading } = useSocialAuth()

  const providers = [
    { 
      id: "google", 
      name: "Google", 
      icon: Chrome,
      variant: "outline" as const
    },
    { 
      id: "github", 
      name: "GitHub", 
      icon: Github,
      variant: "outline" as const
    },
    { 
      id: "linkedin_oidc", 
      name: "LinkedIn", 
      icon: Linkedin,
      variant: "outline" as const
    },
    { 
      id: "facebook", 
      name: "Facebook", 
      icon: Facebook,
      variant: "outline" as const
    }
  ]

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {providers.map((provider) => (
        <Button
          key={provider.id}
          variant={provider.variant}
          type="button"
          disabled={isLoading}
          onClick={() => login(provider.id as any)}
          className="w-full"
        >
          <provider.icon data-icon="inline-start" aria-hidden="true" />
          Continue with {provider.name}
        </Button>
      ))}
    </div>
  )
}
