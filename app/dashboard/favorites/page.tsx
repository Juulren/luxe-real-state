"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Property } from "@/lib/mock-data"
import { fetchFavorites, removeFavorite } from "@/lib/user-actions"
import { PropertyGrid } from "@/components/property-grid"
import { buttonVariants } from "@/components/ui/button-variants"
import { cn } from "@/lib/utils"
import { HeartOff, Loader2, CheckCircle2, AlertCircle } from "lucide-react"

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Property[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  // Mock user ID for now - in a real app, this would come from an auth hook
  const userId = "user-1" 

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [notification])

  useEffect(() => {
    async function loadFavorites() {
      try {
        setIsLoading(true)
        const data = await fetchFavorites(userId)
        setFavorites(data)
      } catch (err) {
        setError("Failed to load favorites. Please try again later.")
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }

    loadFavorites()
  }, [userId])

  const handleUnfavorite = async (propertyId: string) => {
    try {
      const err = await removeFavorite(userId, propertyId)
      if (err) throw err
      
      setFavorites((prev) => prev.filter((p) => p.id !== propertyId))
      setNotification({ message: "Property removed from favorites", type: 'success' })
    } catch (err) {
      console.error("Failed to remove favorite:", err)
      setNotification({ message: "Failed to remove favorite", type: 'error' })
    }
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse">Loading your favorites...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8 relative">
      {/* Toast Notification */}
      {notification && (
        <div className={cn(
          "fixed bottom-8 right-8 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-lg border animate-in fade-in slide-in-from-bottom-4 duration-300",
          notification.type === 'success' ? "bg-white border-emerald-100 text-emerald-800" : "bg-white border-red-100 text-red-800"
        )}>
          {notification.type === 'success' ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          ) : (
            <AlertCircle className="h-5 w-5 text-red-500" />
          )}
          <span className="font-medium text-sm">{notification.message}</span>
        </div>
      )}

      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight text-foreground font-heading">
          My Favorites
        </h1>
        <p className="text-muted-foreground text-lg">
          Manage the properties you've saved for later.
        </p>
      </div>

      {error ? (
        <div className="p-6 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive text-center">
          {error}
        </div>
      ) : favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 bg-card border border-dashed border-border rounded-2xl text-center gap-4">
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
            <HeartOff className="h-8 w-8 text-muted-foreground" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold">No favorites yet</h3>
            <p className="text-muted-foreground max-w-xs mx-auto">
              You haven't saved any properties to your favorites list yet.
            </p>
          </div>
          <Link 
            href="/dashboard" 
            className={cn(buttonVariants({ variant: 'default' }), "rounded-full px-8 mt-2")}
          >
            Browse Properties
          </Link>
        </div>
      ) : (
        <PropertyGrid 
          properties={favorites} 
          onAction={handleUnfavorite}
          actionLabel="Remove from favorites"
          actionIcon={HeartOff}
        />
      )}
    </div>
  )
}
