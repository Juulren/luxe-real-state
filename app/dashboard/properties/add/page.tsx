"use client"

import { BasicInfoSection } from "@/components/add-property/BasicInfoSection"
import { DescriptionSection } from "@/components/add-property/DescriptionSection"
import { DetailsSection } from "@/components/add-property/DetailsSection"
import { GallerySection } from "@/components/add-property/GallerySection"
import { LocationSection } from "@/components/add-property/LocationSection"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { useForm, FormProvider } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { propertySchema, PropertyFormData } from "@/lib/property-schema"
import { useEffect } from "react"

/**
 * AddPropertyPage component that assembles the various form sections
 * for adding or editing a property.
 * 
 * @returns {React.JSX.Element} The rendered page with all form sections.
 */
export default function AddPropertyPage() {
  const methods = useForm<PropertyFormData>({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      status: "for-sale",
      type: "apartment",
      bedrooms: 3,
      bathrooms: 2,
      parking: 1,
      amenities: [],
      images: []
    }
  })

  useEffect(() => {
    const savedDraft = localStorage.getItem("property-form-draft")
    if (savedDraft) {
      try {
        const parsedDraft = JSON.parse(savedDraft)
        methods.reset(parsedDraft)
      } catch (e) {
        console.error("Failed to parse draft:", e)
      }
    }
  }, [methods])

  const onSubmit = (data: PropertyFormData) => {
    console.log("Form Submitted:", data)
    alert("Property saved successfully! (Check console for data)")
    localStorage.removeItem("property-form-draft")
  }

  const saveDraft = () => {
    const data = methods.getValues()
    localStorage.setItem("property-form-draft", JSON.stringify(data))
    alert("Draft saved to local storage!")
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="max-w-4xl mx-auto py-4 space-y-8">
        <header className="mb-2 flex justify-between items-center">
          <p className="text-base text-gray-500 max-w-2xl font-normal">
            Fill in the details below to create a new listing. Fields marked with * are mandatory.
          </p>
          <Button variant="outline" type="button" onClick={saveDraft} className="text-primary border-primary">
            Save Draft
          </Button>
        </header>

        <div className="space-y-8 pb-12">
          <BasicInfoSection />
          <DescriptionSection />
          
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-heading">Gallery</CardTitle>
            </CardHeader>
            <CardContent>
              <GallerySection />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-heading">Location</CardTitle>
            </CardHeader>
            <CardContent>
              <LocationSection />
            </CardContent>
          </Card>

          <DetailsSection />
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-background border-t p-4 flex justify-between items-center max-w-4xl mx-auto shadow-[0_-4px_6px_-1px_rgb(0,0,0,0.1)] z-50">
          <Button variant="outline" type="button" className="px-8">Cancel</Button>
          <Button type="submit" className="px-8 bg-primary text-white">Save Property</Button>
        </div>
      </form>
    </FormProvider>
  )
}
