import { z } from "zod"

export const propertySchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  price: z.coerce.number().min(1, "Price must be greater than 0"),
  status: z.enum(["for-sale", "for-rent", "sold"]),
  type: z.enum(["apartment", "house", "villa", "commercial"]),
  description: z.string().min(20, "Description must be at least 20 characters"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  area: z.coerce.number().min(1, "Area must be greater than 0"),
  yearBuilt: z.coerce.number().min(1800, "Invalid year").max(new Date().getFullYear(), "Year cannot be in the future"),
  bedrooms: z.number().min(0),
  bathrooms: z.number().min(0),
  parking: z.number().min(0),
  amenities: z.array(z.string()),
  images: z.array(z.object({
    id: z.string(),
    url: z.string(),
    isMain: z.boolean()
  })).min(1, "At least one image is required")
})

export type PropertyFormData = z.infer<typeof propertySchema>
