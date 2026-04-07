import React from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Info } from 'lucide-react'
import { useFormContext, Controller } from "react-hook-form"
import { PropertyFormData } from "@/lib/property-schema"

/**
 * BasicInfoSection component for capturing core property details
 * like title, price, status, and type.
 * 
 * @returns {React.JSX.Element} The rendered basic information section.
 */
export function BasicInfoSection() {
  const { register, control, formState: { errors } } = useFormContext<PropertyFormData>()

  return (
    <Card className="shadow-sm border-gray-100 overflow-hidden">
      <CardHeader className="px-8 py-6 border-b border-[#D9ECC8]/30 flex flex-row items-center gap-3 bg-gradient-to-r from-[#D9ECC8]/10 to-transparent">
        <div className="w-8 h-8 rounded-full bg-[#D9ECC8] flex items-center justify-center text-[#19322F]">
          <Info className="h-5 w-5" />
        </div>
        <h2 className="text-xl font-bold text-[#19322F]">Basic Information</h2>
      </CardHeader>
      <CardContent className="p-8 space-y-6">
        <div className="space-y-1.5">
          <Label htmlFor="title" className="text-sm font-medium text-[#19322F]">
            Property Title <span className="text-red-500">*</span>
          </Label>
          <Input 
            id="title" 
            placeholder="e.g. Modern Penthouse with Ocean View" 
            className="w-full text-base px-4 py-2.5 rounded-md border-gray-200"
            {...register("title")}
          />
          {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <Label htmlFor="price" className="text-sm font-medium text-[#19322F]">
              Price <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium text-sm">$</span>
              <Input 
                id="price" 
                type="number" 
                placeholder="0.00" 
                className="pl-7 pr-4 py-2.5 rounded-md border-gray-200 bg-white text-base font-medium"
                {...register("price")}
              />
            </div>
            {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="status" className="text-sm font-medium text-[#19322F]">
              Status
            </Label>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <SelectTrigger id="status" className="w-full px-4 py-2.5 rounded-md border-gray-200">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="for-sale">For Sale</SelectItem>
                    <SelectItem value="for-rent">For Rent</SelectItem>
                    <SelectItem value="sold">Sold</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="type" className="text-sm font-medium text-[#19322F]">
              Property Type
            </Label>
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <SelectTrigger id="type" className="w-full px-4 py-2.5 rounded-md border-gray-200">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="apartment">Apartment</SelectItem>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="villa">Villa</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
