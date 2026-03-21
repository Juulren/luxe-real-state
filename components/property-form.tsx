import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export function PropertyForm({ onCancel }: { onCancel?: () => void }) {
  return (
    <form className="grid gap-4 py-4" onSubmit={(e) => e.preventDefault()}>
      <div className="grid gap-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" placeholder="e.g., Luxury Villa with Pool" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="price">Price</Label>
          <Input id="price" type="number" placeholder="0" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="type">Property Type</Label>
          <Select>
            <SelectTrigger id="type">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="House">House</SelectItem>
              <SelectItem value="Apartment">Apartment</SelectItem>
              <SelectItem value="Villa">Villa</SelectItem>
              <SelectItem value="Penthouse">Penthouse</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="location">Location</Label>
        <Input id="location" placeholder="e.g., Beverly Hills, CA" />
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="beds">Beds</Label>
          <Input id="beds" type="number" placeholder="0" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="baths">Baths</Label>
          <Input id="baths" type="number" placeholder="0" step="0.5" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="area">Area (m²)</Label>
          <Input id="area" type="number" placeholder="0" />
        </div>
      </div>
      <div className="flex justify-end gap-3 mt-4">
        <Button variant="outline" type="button" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          Save Property
        </Button>
      </div>
    </form>
  )
}
