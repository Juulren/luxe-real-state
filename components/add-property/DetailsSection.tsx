import React from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Ruler, Minus, Plus, Bed, ShowerHead, Car, LucideIcon } from 'lucide-react'
import { useFormContext, Controller } from "react-hook-form"
import { PropertyFormData } from "@/lib/property-schema"

/**
 * DetailsSection component for property details like area, year built,
 * counters for rooms, and amenities.
 * 
 * @returns {React.JSX.Element} The rendered details section.
 */
export function DetailsSection() {
  const { register, control, formState: { errors } } = useFormContext<PropertyFormData>()

  /**
   * Helper component for numeric counter controls.
   */
  const CounterControl = ({ 
    label, 
    value, 
    onIncrement, 
    onDecrement, 
    icon: Icon,
    id
  }: { 
    label: string, 
    value: number, 
    onIncrement: () => void, 
    onDecrement: () => void,
    icon: LucideIcon,
    id: string
  }) => (
    <div className="flex items-center justify-between">
      <Label className="text-sm font-medium text-[#19322F] flex items-center gap-2">
        <Icon className="h-4 w-4 text-gray-400" /> {label}
      </Label>
      <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-white shadow-sm">
        <Button 
          variant="ghost" 
          size="icon" 
          type="button" 
          onClick={onDecrement}
          aria-label={`decrement-${id}`}
          className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 border-r border-gray-100 rounded-none"
        >
          <Minus className="h-3 w-3" />
        </Button>
        <div className="w-10 text-center bg-transparent text-[#19322F] flex items-center justify-center text-sm font-medium h-8" aria-label={`${id}-count`}>
          {value}
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          type="button" 
          onClick={onIncrement}
          aria-label={`increment-${id}`}
          className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 border-l border-gray-100 rounded-none"
        >
          <Plus className="h-3 w-3" />
        </Button>
      </div>
    </div>
  )

  const amenitiesList = [
    { id: 'pool', label: 'Swimming Pool' },
    { id: 'garden', label: 'Garden' },
    { id: 'ac', label: 'Air Conditioning' },
    { id: 'smart', label: 'Smart Home' }
  ]

  return (
    <Card className="shadow-sm border-gray-100 overflow-hidden">
      <CardHeader className="px-6 py-4 border-b border-[#D9ECC8]/30 flex flex-row items-center gap-3 bg-gradient-to-r from-[#D9ECC8]/10 to-transparent">
        <div className="w-8 h-8 rounded-full bg-[#D9ECC8] flex items-center justify-center text-[#19322F]">
          <Ruler className="h-5 w-5" />
        </div>
        <h2 className="text-lg font-bold text-[#19322F]">Details</h2>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="area" className="text-xs text-gray-500 font-medium uppercase tracking-wider">Area (m²)</Label>
            <Input 
              id="area" 
              type="number" 
              placeholder="0" 
              className="w-full text-left px-3 py-2 rounded border-gray-200 bg-gray-50 text-[#19322F] text-sm" 
              {...register("area")}
            />
            {errors.area && <p className="text-[10px] text-red-500">{errors.area.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="yearBuilt" className="text-xs text-gray-500 font-medium uppercase tracking-wider">Year Built</Label>
            <Input 
              id="yearBuilt" 
              type="number" 
              placeholder="YYYY" 
              className="w-full text-left px-3 py-2 rounded border-gray-200 bg-gray-50 text-[#19322F] text-sm" 
              {...register("yearBuilt")}
            />
            {errors.yearBuilt && <p className="text-[10px] text-red-500">{errors.yearBuilt.message}</p>}
          </div>
        </div>

        <hr className="border-gray-100" />

        <div className="space-y-4">
          <Controller
            name="bedrooms"
            control={control}
            render={({ field }) => (
              <CounterControl 
                label="Bedrooms" 
                value={field.value} 
                onIncrement={() => field.onChange(field.value + 1)} 
                onDecrement={() => field.onChange(Math.max(0, field.value - 1))}
                icon={Bed}
                id="bedrooms"
              />
            )}
          />
          <Controller
            name="bathrooms"
            control={control}
            render={({ field }) => (
              <CounterControl 
                label="Bathrooms" 
                value={field.value} 
                onIncrement={() => field.onChange(field.value + 1)} 
                onDecrement={() => field.onChange(Math.max(0, field.value - 1))}
                icon={ShowerHead}
                id="bathrooms"
              />
            )}
          />
          <Controller
            name="parking"
            control={control}
            render={({ field }) => (
              <CounterControl 
                label="Parking" 
                value={field.value} 
                onIncrement={() => field.onChange(field.value + 1)} 
                onDecrement={() => field.onChange(Math.max(0, field.value - 1))}
                icon={Car}
                id="parking"
              />
            )}
          />
        </div>

        <hr className="border-gray-100" />

        <div className="space-y-3">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Amenities</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
            {amenitiesList.map((amenity) => (
              <div key={amenity.id} className="flex items-center space-x-2.5 cursor-pointer group">
                <Controller
                  name="amenities"
                  control={control}
                  render={({ field }) => (
                    <Checkbox 
                      id={amenity.id} 
                      checked={field.value?.includes(amenity.id)}
                      onCheckedChange={(checked) => {
                        const current = field.value || []
                        const next = checked 
                          ? [...current, amenity.id]
                          : current.filter(val => val !== amenity.id)
                        field.onChange(next)
                      }}
                    />
                  )}
                />
                <label 
                  htmlFor={amenity.id} 
                  className="text-sm text-gray-700 cursor-pointer group-hover:text-[#19322F] transition-colors"
                >
                  {amenity.label}
                </label>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
