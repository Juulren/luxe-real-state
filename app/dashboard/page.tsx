"use client"

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SummaryStats } from '@/components/summary-stats'
import { PropertyGrid } from '@/components/property-grid'
import { PropertyFilters } from '@/components/property-filters'
import { PropertyForm } from '@/components/property-form'
import { InquiryList } from '@/components/inquiry-list'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { mockProperties, mockInquiries } from '@/lib/mock-data'

export default function DashboardPage() {
  const [selectedType, setSelectedType] = useState('All')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const filteredProperties = selectedType === 'All' 
    ? mockProperties 
    : mockProperties.filter(p => p.type === selectedType)

  return (
    <div className="flex flex-col gap-10">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Property Management Dashboard
          </h1>
          <p className="text-muted-foreground">
            Manage your listings and inquiries efficiently.
          </p>
        </div>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger
            render={
              <Button className="rounded-full px-6 font-semibold flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add New Property
              </Button>
            }
          />
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Property</DialogTitle>
              <DialogDescription>
                Fill in the details below to create a new property listing.
              </DialogDescription>
            </DialogHeader>
            <PropertyForm onCancel={() => setIsAddDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <SummaryStats />

      <div className="grid gap-10 lg:grid-cols-1">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground font-heading">Active Listings</h2>
          </div>
          
          <PropertyFilters selectedType={selectedType} onTypeChange={setSelectedType} />
          
          <PropertyGrid properties={filteredProperties} />
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground font-heading">Recent Inquiries</h2>
            <Button variant="link" className="text-primary font-semibold">View all inquiries</Button>
          </div>
          
          <InquiryList inquiries={mockInquiries} properties={mockProperties} />
        </div>
      </div>
    </div>
  )
}
