"use client"

import Link from "next/link"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"

import { useSearchParams } from "next/navigation"

export default function AuthCodeErrorPage() {
  const searchParams = useSearchParams()
  const message = searchParams.get('message') || 'An unexpected error occurred during authentication.'

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-md shadow-lg border-destructive/20">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <AlertCircle className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl font-heading text-destructive">Authentication Error</CardTitle>
          <CardDescription>
            We encountered a problem while signing you in.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-center">
          <p className="text-sm text-muted-foreground">
            There was an issue with the authentication provider or the communication between Supabase and the provider.
          </p>
          <div className="rounded-md bg-muted p-3 text-left text-xs font-mono break-all">
            <p className="font-bold mb-1">Error Message:</p>
            <p>{message}</p>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          <Link 
            href="/auth/login" 
            className={cn(buttonVariants({ className: "w-full" }))}
          >
            Try Again
          </Link>
          <Link 
            href="/" 
            className={cn(buttonVariants({ variant: "ghost", className: "w-full flex items-center gap-2" }))}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
}
