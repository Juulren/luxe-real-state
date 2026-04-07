import { SiteHeader } from '@/components/site-header'
import { PropertyGrid } from '@/components/property-grid'
import { HeroSearch } from '@/components/hero-search'
import { mockProperties } from '@/lib/mock-data'
import { Suspense } from 'react'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="container mx-auto px-8 py-12">
        <div className="flex flex-col gap-12 text-center items-center mb-16 pt-8">
          <h1 className="text-6xl font-bold tracking-tighter max-w-3xl font-heading leading-[1.1]">
            Find your <span className="text-primary border-b-4 border-primary/20">sanctuary</span> in the world&apos;s most desirable locations.
          </h1>
          <Suspense fallback={<div className="h-14 w-full max-w-2xl bg-muted animate-pulse rounded-xl" />}>
            <HeroSearch />
          </Suspense>
        </div>

        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold font-heading">Featured Collections</h2>
              <p className="text-muted-foreground mt-1">Curated properties for the discerning eye.</p>
            </div>
            <button className="text-primary font-semibold flex items-center gap-1 hover:underline">
              View all <span className="ml-1">→</span>
            </button>
          </div>
          
          <PropertyGrid properties={mockProperties.slice(0, 8)} />
        </div>
      </main>
    </div>
  )
}
