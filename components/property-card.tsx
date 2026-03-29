import Image from 'next/image'
import { Bed, Bath, Maximize2, MapPin, HeartOff } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Property } from '@/lib/mock-data'

interface PropertyCardProps {
  property: Property
  onAction?: (id: string) => void
  actionLabel?: string
  actionIcon?: React.ElementType
}

export function PropertyCard({ property, onAction, actionLabel, actionIcon: ActionIcon }: PropertyCardProps) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
// ...
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(property.price)

  const priceDisplay = property.status === 'For Rent' ? `${formattedPrice}/mo` : formattedPrice

  return (
    <Card className="overflow-hidden border-none shadow-sm transition-all hover:shadow-md bg-card">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {/* Cover Image - Using the first image in the array */}
        <div className="absolute inset-0 bg-muted">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className="object-cover transition-transform hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        
        {/* Status and Badge overlays */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {property.badge !== 'None' && (
            <Badge variant="secondary" className="bg-white/90 text-primary border-none font-bold uppercase text-[10px] py-0.5">
              {property.badge}
            </Badge>
          )}
          <Badge className="w-fit bg-primary/90 text-white border-none font-bold uppercase text-[10px] py-0.5">
            {property.status}
          </Badge>
        </div>

        {/* Action Button (e.g. Unfavorite) */}
        {onAction && (
          <div className="absolute top-3 right-3">
            <Button
              variant="secondary"
              size="icon-sm"
              className="rounded-full bg-white/90 hover:bg-white text-destructive border-none shadow-sm"
              onClick={(e) => {
                e.preventDefault()
                onAction(property.id)
              }}
              aria-label={actionLabel || "Action"}
            >
              {ActionIcon ? <ActionIcon className="h-4 w-4" /> : <HeartOff className="h-4 w-4" />}
            </Button>
          </div>
        )}
      </div>

      <CardContent className="p-4 pt-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-lg truncate text-foreground">{property.title}</h3>
          <span className="font-bold text-primary">{priceDisplay}</span>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
          <MapPin className="h-3.5 w-3.5" />
          <span className="truncate">{property.location}</span>
        </div>
      </CardContent>

      <CardFooter className="px-4 pb-4 pt-0 border-t border-border/50 flex items-center justify-between text-muted-foreground">
        <div className="flex items-center gap-4 py-3 text-xs font-medium w-full">
          <div className="flex items-center gap-1.5">
            <Bed className="h-4 w-4 text-primary/70" />
            <span>{property.beds} <span className="hidden sm:inline">Beds</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-primary/70" />
            <span>{property.baths} <span className="hidden sm:inline">Baths</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize2 className="h-4 w-4 text-primary/70" />
            <span>{property.area} <span className="hidden sm:inline">m²</span></span>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}
