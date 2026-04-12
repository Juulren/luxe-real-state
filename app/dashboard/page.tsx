"use client"

import { useState } from 'react'
import { Plus, LayoutGrid } from 'lucide-react'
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
import Link from 'next/link'

/**
 * Dashboard page for managing properties and inquiries.
 * Refined for Luxe aesthetic.
 */
export default function DashboardPage() {
  const [selectedType, setSelectedType] = useState('All')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const filteredProperties = selectedType === 'All' 
    ? mockProperties.slice(0, 4) 
    : mockProperties.filter(p => p.type === selectedType).slice(0, 4)

  return (
    <div className="flex flex-col gap-12 text-foreground">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="size-2 h-8 bg-primary rounded-full"></div>
            <h1 className='text-4xl font-light tracking-tight'>Management Overview</h1>
          </div>
          <p className="text-muted-foreground font-light max-w-xl text-base">
            Track your portfolio performance and manage incoming client interest.
          </p>
        </div>
        
        <Button 
          render={<Link href="/dashboard/properties/add" />}
          className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs uppercase tracking-[0.15em] h-12 shadow-lg shadow-primary/20 flex items-center gap-3 active:scale-95 transition-all"
        >
          <Plus data-icon="inline-start" className="size-5" />
          Add New Property
        </Button>
      </div>

      <SummaryStats />

      <div className="grid gap-16">
        <section className="flex flex-col gap-8">
          <div className="flex items-end justify-between">
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl font-light">Active Listings</h2>
              <p className="text-sm text-muted-foreground font-light">Your current properties live on the market.</p>
            </div>
            <Link href="/agent/dashboard" className="text-primary font-bold text-xs uppercase tracking-widest hover:underline">
              View All Listings
            </Link>
          </div>
          
          <div className="bg-card p-1 rounded-2xl shadow-sm border w-fit">
            <PropertyFilters selectedType={selectedType} onTypeChange={setSelectedType} />
          </div>
          
          <PropertyGrid properties={filteredProperties} />
        </section>

        <section className="flex flex-col gap-8">
          <div className="flex items-end justify-between">
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl font-light">Recent Inquiries</h2>
              <p className="text-sm text-muted-foreground font-light">Direct messages from potential clients.</p>
            </div>
            <Link href="/agent/dashboard" className="text-primary font-bold text-xs uppercase tracking-widest hover:underline">
              Manage Inquiries
            </Link>
          </div>
          
          <div className="bg-card rounded-3xl border shadow-soft overflow-hidden">
            <InquiryList inquiries={mockInquiries.slice(0, 5)} properties={mockProperties} />
          </div>
        </section>
      </div>
    </div>
  )
}
