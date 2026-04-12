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
import { Save, ChevronLeft, LayoutGrid } from 'lucide-react'
import Link from 'next/link'

/**
 * AddPropertyPage component that assembles the various form sections
 * for adding or editing a property.
 * Refined for Luxe aesthetic.
 */
export default function AddPropertyPage() {
  const methods = useForm({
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
      <form onSubmit={methods.handleSubmit(onSubmit)} className="max-w-4xl mx-auto flex flex-col gap-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <div className="size-2 h-8 bg-primary rounded-full"></div>
              <h1 className='text-4xl font-light tracking-tight'>List New Property</h1>
            </div>
            <p className="text-muted-foreground font-light max-w-xl">
              Showcase your exclusive property to our discerning global clientele. Fields marked with * are required.
            </p>
          </div>
          <Button 
            variant="outline" 
            type="button" 
            onClick={saveDraft} 
            className="rounded-xl font-bold text-xs uppercase tracking-widest h-11 px-6"
          >
            <Save data-icon="inline-start" className="size-4" />
            Save Draft
          </Button>
        </header>

        <div className="flex flex-col gap-10 pb-32">
          <BasicInfoSection />
          <DescriptionSection />
          
          <Card className="border shadow-soft rounded-[2rem] overflow-hidden bg-card">
            <CardHeader className="p-8 pb-4">
              <div className="flex items-center gap-3">
                <LayoutGrid data-icon="inline-start" className="size-5 text-primary/60" />
                <CardTitle className="text-2xl font-light">Gallery & Media</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="px-8 pb-8">
              <GallerySection />
            </CardContent>
          </Card>

          <Card className="border shadow-soft rounded-[2rem] overflow-hidden bg-card">
            <CardHeader className="p-8 pb-4">
              <div className="flex items-center gap-3">
                <div className="size-1.5 h-1.5 rounded-full bg-primary" />
                <CardTitle className="text-2xl font-light">Location Details</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="px-8 pb-8">
              <LocationSection />
            </CardContent>
          </Card>

          <DetailsSection />
        </div>

        {/* Footer Actions */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-2xl px-6 z-50">
          <div className="bg-card/80 backdrop-blur-xl border p-3 rounded-[2rem] shadow-soft flex items-center justify-between gap-4">
            <Button 
              variant="ghost" 
              type="button" 
              className="rounded-full px-8 font-bold text-xs uppercase tracking-widest text-muted-foreground hover:bg-accent"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="rounded-full px-10 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs uppercase tracking-[0.15em] h-12 shadow-lg shadow-primary/20"
            >
              Publish Listing
            </Button>
          </div>
        </div>
      </form>
    </FormProvider>
  )
}
