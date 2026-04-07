"use client"

import { useState, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Plus, 
  Trash2, 
  Image as ImageIcon, 
  Upload, 
  CheckCircle2, 
  AlertCircle 
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useFormContext } from "react-hook-form"
import { PropertyFormData } from "@/lib/property-schema"

export interface GalleryImage {
  id: string
  url: string
  isMain: boolean
}

export function GallerySection() {
  const { setValue, watch, formState: { errors } } = useFormContext<PropertyFormData>()
  const images = watch("images") || []
  const [uploading, setUploading] = useState<{ id: string; progress: number } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    const file = files[0]
    const id = Math.random().toString(36).substring(7)
    
    setUploading({ id, progress: 0 })

    for (let i = 0; i <= 100; i += 20) {
      setUploading({ id, progress: i })
      await new Promise(resolve => setTimeout(resolve, 200))
    }

    const newImage: GalleryImage = {
      id,
      url: URL.createObjectURL(file),
      isMain: images.length === 0
    }

    setValue("images", [...images, newImage], { shouldValidate: true })
    setUploading(null)
    
    if (fileInputRef.current) {
        fileInputRef.current.value = ''
    }
  }

  const deleteImage = (id: string) => {
    const updatedImages = images.filter(img => img.id !== id)
    if (images.find(img => img.id === id)?.isMain && updatedImages.length > 0) {
        updatedImages[0].isMain = true
    }
    setValue("images", updatedImages, { shouldValidate: true })
  }

  const setMainImage = (id: string) => {
    const updatedImages = images.map(img => ({
      ...img,
      isMain: img.id === id
    }))
    setValue("images", updatedImages, { shouldValidate: true })
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((image) => (
          <Card key={image.id} className="relative group overflow-hidden border-2 hover:border-primary transition-all duration-200">
            <CardContent className="p-0 aspect-[4/3] relative">
              <img 
                src={image.url} 
                alt="Property preview" 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2 flex gap-2">
                {image.isMain && (
                  <Badge variant="default" className="bg-primary text-white shadow-sm border-none">
                    Main Image
                  </Badge>
                )}
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                {!image.isMain && (
                  <Button 
                    size="sm" 
                    variant="secondary" 
                    onClick={() => setMainImage(image.id)}
                    className="h-8 text-xs font-medium"
                  >
                    Set as Main
                  </Button>
                )}
                <Button 
                  size="icon" 
                  variant="destructive" 
                  aria-label="Delete image"
                  onClick={() => deleteImage(image.id)}
                  className="h-8 w-8"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        <Card 
          className={cn(
            "relative group overflow-hidden border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-all duration-200 aspect-[4/3]",
            uploading && "pointer-events-none"
          )}
          onClick={() => fileInputRef.current?.click()}
        >
          <CardContent className="flex flex-col items-center justify-center h-full p-4 text-center cursor-pointer">
            {uploading ? (
              <div className="w-full space-y-4 px-4">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                  <span className="font-medium">Uploading...</span>
                  <span>{uploading.progress}%</span>
                </div>
                <Progress value={uploading.progress} className="h-2 w-full" />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Upload className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Click to upload or drag and drop</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    PNG, JPG or WEBP (max. 5MB)
                  </p>
                </div>
              </div>
            )}
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleUpload}
              data-testid="image-upload-input"
            />
          </CardContent>
        </Card>
      </div>
      {errors.images && <p className="text-xs text-red-500">{errors.images.message}</p>}
    </div>
  )
}
