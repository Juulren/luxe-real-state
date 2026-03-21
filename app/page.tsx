import { SiteHeader } from '@/components/site-header'
import { PropertyGrid } from '@/components/property-grid'
import { PropertyFilters } from '@/components/property-filters'
import { mockProperties } from '@/lib/mock-data'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="container mx-auto px-8 py-12">
        <div className="flex flex-col gap-12 text-center items-center mb-16">
          <h1 className="text-6xl font-bold tracking-tighter max-w-2xl font-heading">
            Find your <span className="text-primary/80 border-b-4 border-primary/20">sanctuary</span>.
          </h1>
          {/* Hero search and other elements would go here */}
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
