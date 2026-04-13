"use client"

import * as React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Bed, Bath, Maximize2, MapPin, Heart, Building2 } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Property } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { useTabSync } from '@/hooks/use-tab-sync'

interface PropertyCardProps {
  property: Property
  onAction?: (id: string) => void
  actionLabel?: string
  actionIcon?: React.ElementType
  featured?: boolean
}

export function PropertyCard({ property, onAction, actionLabel, actionIcon: ActionIcon, featured = false }: PropertyCardProps) {
  const [isFavorite, setIsFavorite] = React.useState(false)
  const { sendMessage } = useTabSync((type, payload) => {
    if (type === 'favorites_updated' && payload?.id === property.id) {
      setIsFavorite(payload.isFavorite)
    }
  })

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const newValue = !isFavorite
    setIsFavorite(newValue)
    sendMessage('favorites_updated', { id: property.id, isFavorite: newValue })
    if (onAction) onAction(property.id)
  }

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(property.price)

  const priceDisplay = property.status === 'For Rent' ? `${formattedPrice}/mo` : formattedPrice

  const DEFAULT_FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop'
  
  // Use state for imgSrc to allow fallback on error
  const [imgSrc, setImgSrc] = React.useState(
    property.main_image || 
    (property.images && property.images.length > 0 ? property.images[0] : DEFAULT_FALLBACK_IMAGE)
  )

  // Update imgSrc if property changes (relevant for client-side filtering/updates)
  React.useEffect(() => {
    setImgSrc(property.main_image || (property.images && property.images.length > 0 ? property.images[0] : DEFAULT_FALLBACK_IMAGE))
  }, [property.main_image, property.images])

  if (featured) {
    return (
      <Link href={`/properties/${property.id}`} className="block group relative rounded-2xl overflow-hidden shadow-soft bg-white dark:bg-white/5 cursor-pointer transform hover:-translate-y-1 transition-all duration-500">
        <div className="aspect-[4/3] w-full overflow-hidden relative">
          <Image
            src={imgSrc}
            alt={property.title}
            fill
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            sizes="(max-width: 1200px) 100vw, 50vw"
            onError={() => setImgSrc(DEFAULT_FALLBACK_IMAGE)}
          />
          <div className="absolute top-4 left-4 flex gap-2 z-10">
            <Badge variant="secondary" className="bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-nordic-dark dark:text-white border-none">
              {property.badge !== 'None' ? property.badge : 'Exclusive'}
            </Badge>
          </div>
          <button 
            onClick={toggleFavorite}
            aria-label={actionLabel || (isFavorite ? "Remove from favorites" : "Add to favorites")}
            className={cn(
              "absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all z-10 backdrop-blur-sm",
              isFavorite 
                ? "bg-mosque text-white" 
                : "bg-white/90 dark:bg-black/60 text-nordic-dark dark:text-white hover:bg-mosque hover:text-white"
            )}
          >
            <Heart className={cn("size-5", isFavorite && "fill-current")} />
          </button>
          <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
        </div>
        <div className="p-6 relative">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-xl font-medium text-nordic-dark dark:text-white group-hover:text-mosque transition-colors">{property.title}</h3>
              <p className="text-nordic-muted text-sm flex items-center gap-1 mt-1">
                <MapPin className="size-3.5" /> {property.location || property.address}
              </p>
            </div>
            <span className="text-xl font-semibold text-mosque dark:text-primary">{priceDisplay}</span>
          </div>
          <div className="flex items-center gap-6 mt-6 pt-6 border-t border-nordic-dark/5 dark:border-white/10">
            <div className="flex items-center gap-2 text-nordic-muted text-sm">
              <Bed className="size-4 text-mosque/60" /> {property.beds} Beds
            </div>
            <div className="flex items-center gap-2 text-nordic-muted text-sm">
              <Bath className="size-4 text-mosque/60" /> {property.baths} Baths
            </div>
            <div className="flex items-center gap-2 text-nordic-muted text-sm">
              <Maximize2 className="size-4 text-mosque/60" /> {property.area} m²
            </div>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link href={`/properties/${property.id}`} className="bg-white dark:bg-white/5 rounded-2xl overflow-hidden shadow-card hover:shadow-premium transition-all duration-500 group cursor-pointer h-full flex flex-col transform hover:-translate-y-1 border border-nordic-dark/5">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={imgSrc}
          alt={property.title}
          fill
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
          onError={() => setImgSrc(DEFAULT_FALLBACK_IMAGE)}
        />
        <button 
          onClick={toggleFavorite}
          aria-label={actionLabel || (isFavorite ? "Remove from favorites" : "Add to favorites")}
          className={cn(
            "absolute top-3 right-3 p-2 rounded-full transition-colors z-10 backdrop-blur-sm",
            isFavorite 
              ? "bg-mosque text-white shadow-lg shadow-mosque/20" 
              : "bg-white/90 dark:bg-black/50 text-nordic-dark hover:bg-mosque hover:text-white shadow-sm"
          )}
        >
          <Heart className={cn("size-4", isFavorite && "fill-current")} />
        </button>
        <div className="absolute bottom-3 left-3 bg-nordic-dark/90 text-white text-[10px] font-bold px-2.5 py-1 rounded tracking-widest uppercase">
          {property.status === 'For Sale' ? 'FOR SALE' : 'FOR RENT'}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-baseline mb-2">
          <h3 className="font-bold text-xl text-nordic-dark dark:text-white">{priceDisplay}</h3>
        </div>
        <h4 className="text-nordic-dark dark:text-gray-200 font-medium truncate mb-1 text-base">{property.title}</h4>
        <p className="text-nordic-muted text-xs mb-4 flex items-center gap-1">
          <MapPin className="size-3" /> {property.address || property.location}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-nordic-dark/5 dark:border-white/10">
          <div className="flex items-center gap-1.5 text-nordic-muted text-xs font-medium">
            <Bed className="size-4 text-mosque/70" /> {property.beds}
          </div>
          <div className="flex items-center gap-1.5 text-nordic-muted text-xs font-medium">
            <Bath className="size-4 text-mosque/70" /> {property.baths}
          </div>
          <div className="flex items-center gap-1.5 text-nordic-muted text-xs font-medium">
            <Maximize2 className="size-4 text-mosque/70" /> {property.area}m²
          </div>
        </div>
      </div>
    </Link>
  )
}
