"use client"

import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
} from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { completeProfile } from "./actions"

const formSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  role: z.enum(["Client", "Agent"], {
    required_error: "Please select a role",
  }),
})

type FormValues = z.infer<typeof formSchema>

export function CompletionForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      role: "Client",
    },
  })

  async function onSubmit(data: FormValues) {
    const formData = new FormData()
    formData.append("fullName", data.fullName)
    formData.append("role", data.role)
    try {
        await completeProfile(formData)
    } catch (error) {
        console.error("Failed to complete profile:", error)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <FieldGroup>
        <Field data-invalid={!!errors.fullName}>
          <FieldLabel htmlFor="fullName">Full Name</FieldLabel>
          <Input
            id="fullName"
            {...register("fullName")}
            aria-invalid={!!errors.fullName}
            placeholder="Enter your full name"
          />
          <FieldError>{errors.fullName?.message}</FieldError>
        </Field>

        <Field data-invalid={!!errors.role}>
          <FieldLabel htmlFor="role">I am a...</FieldLabel>
          <Controller
            name="role"
            control={control}
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger id="role" aria-invalid={!!errors.role}>
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Client">Potential Buyer / Renter</SelectItem>
                  <SelectItem value="Agent">Real Estate Agent</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          <FieldError>{errors.role?.message}</FieldError>
        </Field>
      </FieldGroup>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Finish Setting Up"}
      </Button>
    </form>
  )
}
