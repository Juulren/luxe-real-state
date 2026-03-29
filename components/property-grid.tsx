import { PropertyCard } from './property-card'
import { Property } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'

interface PropertyGridProps {
  properties: Property[]
  onAction?: (id: string) => void
  actionLabel?: string
  actionIcon?: React.ElementType
}

export function PropertyGrid({ properties, onAction, actionLabel, actionIcon }: PropertyGridProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {properties.map((property) => (
          <PropertyCard 
            key={property.id} 
            property={property} 
            onAction={onAction}
            actionLabel={actionLabel}
            actionIcon={actionIcon}
          />
        ))}
      </div>
      
      {properties.length >= 25 && (
        <div className="flex justify-center mt-4">
          <Button variant="outline" className="px-8">
            Load more properties
          </Button>
        </div>
      )}
    </div>
  )
}
