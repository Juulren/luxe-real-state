"use client"

import { useState } from "react"
import { BasicInfoSection } from "@/components/add-property/BasicInfoSection"
import { DescriptionSection } from "@/components/add-property/DescriptionSection"
import { DetailsSection } from "@/components/add-property/DetailsSection"
import { GallerySection, GalleryImage } from "@/components/add-property/GallerySection"
import { LocationSection } from "@/components/add-property/LocationSection"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

/**
 * AddPropertyPage component that assembles the various form sections
 * for adding or editing a property.
 * 
 * @returns {React.JSX.Element} The rendered page with all form sections.
 */
export default function AddPropertyPage() {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [address, setAddress] = useState("")

  return (
    <div className="max-w-4xl mx-auto py-4 space-y-8">
      <header className="mb-2">
        <p className="text-base text-gray-500 max-w-2xl font-normal">
          Fill in the details below to create a new listing. Fields marked with * are mandatory.
        </p>
      </header>

      <div className="space-y-8 pb-12">
        <BasicInfoSection />
        <DescriptionSection />
        
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-heading">Gallery</CardTitle>
          </CardHeader>
          <CardContent>
            <GallerySection images={images} onImagesChange={setImages} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-heading">Location</CardTitle>
          </CardHeader>
          <CardContent>
            <LocationSection address={address} onAddressChange={setAddress} />
          </CardContent>
        </Card>

        <DetailsSection />
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-background border-t p-4 flex justify-between items-center max-w-4xl mx-auto shadow-[0_-4px_6px_-1px_rgb(0,0,0,0.1)] z-50">
        <Button variant="outline" className="px-8">Cancel</Button>
        <Button className="px-8 bg-primary text-white">Save Property</Button>
      </div>
    </div>
  )
}
