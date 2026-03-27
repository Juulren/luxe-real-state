import { BasicInfoSection } from "@/components/add-property/BasicInfoSection"
import { DescriptionSection } from "@/components/add-property/DescriptionSection"
import { DetailsSection } from "@/components/add-property/DetailsSection"

/**
 * AddPropertyPage component that assembles the various form sections
 * for adding or editing a property.
 * 
 * @returns {React.JSX.Element} The rendered page with all form sections.
 */
export default function AddPropertyPage() {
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
        <DetailsSection />
      </div>
    </div>
  )
}
