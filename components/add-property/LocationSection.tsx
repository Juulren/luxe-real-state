"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MapPin } from "lucide-react"
import { useFormContext } from "react-hook-form"
import { PropertyFormData } from "@/lib/property-schema"

export function LocationSection() {
  const { register, watch, formState: { errors } } = useFormContext<PropertyFormData>()
  const address = watch("address")

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="address">Property Address</Label>
        <div className="relative">
          <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            id="address"
            placeholder="e.g. 123 Luxury Lane, Beverly Hills, CA"
            className="pl-9"
            {...register("address")}
          />
        </div>
        {errors.address && <p className="text-xs text-red-500">{errors.address.message}</p>}
      </div>

      <Card className="overflow-hidden border-2 border-muted/50">
        <CardContent className="p-0 aspect-video relative bg-muted/30 flex items-center justify-center" data-testid="map-placeholder">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50" />
          <div className="relative flex flex-col items-center gap-3 p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-foreground">Interactive Map Preview</p>
              <p className="text-sm text-muted-foreground max-w-[300px]">
                {address || "Enter an address to see the property location on the map."}
              </p>
            </div>
          </div>
          
          <div className="absolute bottom-4 right-4 flex flex-col gap-2">
            <div className="w-8 h-8 rounded bg-white shadow-sm border flex items-center justify-center font-bold text-lg cursor-pointer hover:bg-muted transition-colors">+</div>
            <div className="w-8 h-8 rounded bg-white shadow-sm border flex items-center justify-center font-bold text-lg cursor-pointer hover:bg-muted transition-colors">-</div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
