import React from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { FileText, Bold, Italic, List } from 'lucide-react'
import { useFormContext } from "react-hook-form"
import { PropertyFormData } from "@/lib/property-schema"

/**
 * DescriptionSection component for capturing a rich text description
 * of the property with a character counter.
 * 
 * @returns {React.JSX.Element} The rendered description section.
 */
export function DescriptionSection() {
  const { register, watch, formState: { errors } } = useFormContext<PropertyFormData>()
  const description = watch("description") || ""
  const maxChars = 2000

  return (
    <Card className="shadow-sm border-gray-100 overflow-hidden">
      <CardHeader className="px-8 py-6 border-b border-[#D9ECC8]/30 flex flex-row items-center gap-3 bg-gradient-to-r from-[#D9ECC8]/10 to-transparent">
        <div className="w-8 h-8 rounded-full bg-[#D9ECC8] flex items-center justify-center text-[#19322F]">
          <FileText className="h-5 w-5" />
        </div>
        <h2 className="text-xl font-bold text-[#19322F]">Description</h2>
      </CardHeader>
      <CardContent className="p-8">
        <div className="mb-3 flex gap-2 border-b border-gray-100 pb-2">
          <Button variant="ghost" size="icon" type="button" aria-label="Bold" className="h-8 w-8 text-gray-400 hover:text-[#19322F]">
            <Bold className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" type="button" aria-label="Italic" className="h-8 w-8 text-gray-400 hover:text-[#19322F]">
            <Italic className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" type="button" aria-label="List" className="h-8 w-8 text-gray-400 hover:text-[#19322F]">
            <List className="h-4 w-4" />
          </Button>
        </div>
        <Textarea 
          id="description" 
          placeholder="Describe the property features, neighborhood, and unique selling points..." 
          className="w-full px-4 py-3 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 text-base leading-relaxed resize-y min-h-[200px]"
          {...register("description")}
          maxLength={maxChars}
        />
        <div className="flex justify-between mt-2">
          {errors.description ? (
            <p className="text-xs text-red-500">{errors.description.message}</p>
          ) : (
            <div />
          )}
          <div className="text-right text-xs text-gray-400">
            {description.length} / {maxChars} characters
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
