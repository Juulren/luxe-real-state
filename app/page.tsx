import { SiteHeader } from '@/components/site-header'
import { PropertyCard } from '@/components/property-card'
import { HeroSearch } from '@/components/hero-search'
import { HomePropertySection } from '@/components/home-property-section'
import { fetchProperties } from '@/lib/user-actions'
import { Suspense } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

export default async function Home() {
  // Fetch properties from database
  const properties = await fetchProperties();
  const featuredProperties = properties.slice(0, 2); // Top 2 for featured
  const recentProperties = properties.slice(2); // Pass the rest to client component

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-mosque selection:text-white">
      <SiteHeader />
      
      <main className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        <section className="py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center space-y-12">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-light tracking-tight leading-[1.1] text-nordic-dark dark:text-white">
              Find your <span className="relative inline-block">
                <span className="relative z-10 font-medium italic">sanctuary</span>
                <span className="absolute bottom-2 left-0 w-full h-4 bg-mosque/20 -rotate-1 z-0"></span>
              </span>.
            </h1>
            
            <Suspense fallback={<Skeleton className="h-16 w-full max-w-2xl mx-auto rounded-2xl" />}>
              <HeroSearch />
            </Suspense>
          </div>
        </section>

        <section className="mb-24">
          <div className="flex items-end justify-between mb-10">
            <div className="flex flex-col gap-2">
              <h2 className="text-3xl md:text-4xl font-light text-nordic-dark dark:text-white tracking-tight">Featured Collections</h2>
              <p className="text-nordic-muted text-base">Curated properties for the discerning eye.</p>
            </div>
            <Button 
              asChild
              variant="link" 
              className="hidden sm:flex items-center gap-2 font-semibold text-mosque hover:text-mosque/80 p-0 h-auto"
            >
              <Link href="/properties">
                View all <ArrowRight data-icon="inline-end" className="size-4" />
              </Link>
            </Button>
          </div>
          
          {featuredProperties.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} featured />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center bg-white dark:bg-card rounded-3xl border border-nordic-dark/5 shadow-soft flex flex-col gap-4 items-center">
              <p className="text-nordic-muted text-lg">No properties found in the database yet.</p>
              <Button asChild variant="outline" className="border-nordic-dark/20 text-nordic-dark">
                <Link href="/dashboard/properties/add">
                  List your first property
                </Link>
              </Button>
            </div>
          )}
        </section>

        <HomePropertySection initialProperties={recentProperties} />
      </main>
    </div>
  )
}
