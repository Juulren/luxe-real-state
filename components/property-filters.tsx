"use client"

import { Button } from '@/components/ui/button'
import { PropertyType } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

interface PropertyFiltersProps {
  selectedType: string
  onTypeChange: (type: string) => void
}

export function PropertyFilters({ selectedType, onTypeChange }: PropertyFiltersProps) {
  const types: (PropertyType | 'All')[] = ['All', 'House', 'Apartment', 'Villa', 'Penthouse']

  return (
    <div className="flex flex-wrap items-center gap-2">
      {types.map((type) => (
        <Button
          key={type}
          variant={selectedType === type ? 'default' : 'outline'}
          size="sm"
          onClick={() => onTypeChange(type)}
          className={cn(
            'rounded-full px-5 h-9 font-medium transition-all',
            selectedType === type ? 'bg-primary text-white hover:bg-primary/90' : 'bg-background hover:bg-accent'
          )}
        >
          {type}
        </Button>
      ))}
      <div className="ml-auto flex items-center gap-2">
        <Button variant="outline" size="sm" className="h-9 font-medium flex items-center gap-2">
           <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-sliders-horizontal"
            >
              <line x1="21" x2="14" y1="4" y2="4" />
              <line x1="10" x2="3" y1="4" y2="4" />
              <line x1="21" x2="12" y1="12" y2="12" />
              <line x1="8" x2="3" y1="12" y2="12" />
              <line x1="21" x2="16" y1="20" y2="20" />
              <line x1="12" x2="3" y1="20" y2="20" />
              <line x1="14" x2="14" y1="2" y2="6" />
              <line x1="8" x2="8" y1="10" y2="14" />
              <line x1="16" x2="16" y1="18" y2="22" />
            </svg>
          Filters
        </Button>
      </div>
    </div>
  )
}
