import { fetchPropertyById, fetchFavorites, User } from '@/lib/user-actions';
import { Metadata } from 'next';
import { PropertyGallery } from '@/components/property-gallery';
import { FavoriteButton } from '@/components/favorite-button';
import { ShareButton } from '@/components/share-button';
import { PropertyActions } from '@/components/property-actions';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { formatPrice, formatArea } from '@/lib/utils';
import { Bed, Bath, Maximize, MapPin, ChevronLeft } from 'lucide-react';
import { createServerSupabaseClient } from '@/lib/supabase';
import { SiteHeader } from '@/components/site-header';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { buttonVariants } from '@/components/ui/button-variants';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const property = await fetchPropertyById(id);

  if (!property) {
    return {
      title: 'Property Not Found | LuxeEstate',
      description: 'The requested property could not be found.',
    };
  }

  return {
    title: `${property.title} | LuxeEstate`,
    description: `View details for ${property.title} located in ${property.address || property.location || 'Unknown'}.`,
  };
}

export default async function PropertyDetailsPage({ params }: Props) {
  const { id } = await params;
  const property = await fetchPropertyById(id);

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <div className="container mx-auto py-24 px-6 text-center flex flex-col items-center gap-4">
          <h1 className="text-4xl font-light">Property Not Found</h1>
          <p className="text-muted-foreground text-lg">The property you are looking for does not exist or has been removed.</p>
          <Link 
            href="/properties"
            className={cn(buttonVariants({ variant: "outline" }), "mt-4")}
          >
            Back to All Properties
          </Link>
        </div>
      </div>
    );
  }

  // Get current user session
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  let isFavorite = false;
  if (user) {
    const favorites = await fetchFavorites(user.id);
    isFavorite = favorites.some(fav => fav.id === property.id);
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <SiteHeader />
      
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <Link 
          href="/properties"
          className={cn(buttonVariants({ variant: "ghost" }), "mb-8 group p-0 hover:bg-transparent text-nordic-muted hover:text-mosque font-medium transition-colors")}
        >
          <ChevronLeft data-icon="inline-start" className="size-5 transition-transform group-hover:-translate-x-1" />
          Back to Listings
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 flex flex-col gap-12">
            <PropertyGallery 
              images={property.images && property.images.length > 0 ? property.images : [property.main_image || '']} 
              title={property.title} 
            />
            
            <section className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="size-2 h-8 bg-mosque rounded-full"></div>
                <h2 className="text-3xl font-light text-nordic-dark dark:text-white">About this property</h2>
              </div>
              <p className="text-lg leading-relaxed text-nordic-muted whitespace-pre-line font-light">
                {property.description}
              </p>
            </section>

            {property.amenities && property.amenities.length > 0 && (
              <section className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <div className="size-2 h-8 bg-mosque rounded-full"></div>
                  <h2 className="text-3xl font-light text-nordic-dark dark:text-white">Amenities</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-3 p-5 rounded-2xl bg-white dark:bg-card border border-nordic-dark/5 shadow-card hover:shadow-soft transition-all group">
                      <div className="size-2 rounded-full bg-mosque/40 group-hover:bg-mosque transition-colors" />
                      <span className="font-medium text-sm text-nordic-dark dark:text-white">{amenity}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="relative">
            <Card className="sticky top-32 shadow-premium rounded-[2rem] overflow-hidden bg-white dark:bg-card border border-nordic-dark/5">
              <CardContent className="p-8 flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="bg-nordic-dark text-white text-[10px] font-bold px-3 py-1 rounded shadow-sm border-none uppercase tracking-widest">
                      {property.status}
                    </Badge>
                    {property.badge && property.badge !== 'None' && (
                      <Badge variant="outline" className="bg-mosque/5 text-mosque border-none font-bold text-[10px] py-1 px-3 uppercase tracking-widest">
                        {property.badge}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-bold tracking-tight text-nordic-dark dark:text-white leading-tight">{property.title}</h1>
                    <div className="flex items-center text-nordic-muted text-sm font-medium">
                      <MapPin data-icon="inline-start" className="size-4 mr-1.5 text-mosque/60" />
                      <span>{property.address || property.location}</span>
                    </div>
                  </div>

                  <div className="text-4xl font-bold text-mosque pt-2">
                    {formatPrice(property.price)}
                    {property.status === 'For Rent' && <span className="text-lg font-medium text-nordic-muted/60 ml-1">/mo</span>}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 py-6 border-y border-nordic-dark/10">
                  <div className="flex flex-col items-center gap-1.5 text-center">
                    <Bed data-icon="inline-start" className="size-5 text-mosque/70" />
                    <span className="font-bold text-lg text-nordic-dark dark:text-white">{property.beds}</span>
                    <span className="text-[10px] text-nordic-muted uppercase tracking-widest font-bold">Beds</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 text-center border-x border-nordic-dark/10">
                    <Bath data-icon="inline-start" className="size-5 text-mosque/70" />
                    <span className="font-bold text-lg text-nordic-dark dark:text-white">{property.baths}</span>
                    <span className="text-[10px] text-nordic-muted uppercase tracking-widest font-bold">Baths</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 text-center">
                    <Maximize data-icon="inline-start" className="size-5 text-mosque/70" />
                    <span className="font-bold text-lg truncate w-full text-nordic-dark dark:text-white">{formatArea(property.area)}</span>
                    <span className="text-[10px] text-nordic-muted uppercase tracking-widest font-bold">Area</span>
                  </div>
                </div>

                <PropertyActions 
                  propertyId={property.id} 
                  propertyTitle={property.title} 
                />

                <div className="flex gap-3 pt-2">
                  <FavoriteButton 
                    propertyId={property.id} 
                    initialIsFavorite={isFavorite} 
                    userId={user?.id || ''} 
                    variant="outline"
                    className="rounded-xl border-nordic-dark/10 text-nordic-dark hover:bg-nordic-dark/5"
                  />
                  <ShareButton 
                    variant="outline"
                    className="rounded-xl border-nordic-dark/10 text-nordic-dark hover:bg-nordic-dark/5 px-4"
                  />
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}

