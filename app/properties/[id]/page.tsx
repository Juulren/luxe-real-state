import { fetchPropertyById, fetchFavorites } from '@/lib/user-actions';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { PropertyGallery } from '@/components/property-gallery';
import { FavoriteButton } from '@/components/favorite-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { formatPrice, formatArea } from '@/lib/utils';
import { Bed, Bath, Maximize, MapPin, Share2 } from 'lucide-react';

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
    description: `View details for ${property.title} located in ${property.location}.`,
  };
}

export default async function PropertyDetailsPage({ params }: Props) {
  const { id } = await params;
  const property = await fetchPropertyById(id);

  if (!property) {
    return (
      <div className="container mx-auto py-12 px-4 text-center">
        <h1 className="text-3xl font-bold mb-4">Property Not Found</h1>
        <p className="text-muted-foreground">The property you are looking for does not exist or has been removed.</p>
      </div>
    );
  }

  // Mock user for now - in a real app, this would come from an auth session
  const userId = 'user_123';
  const favorites = await fetchFavorites(userId);
  const isFavorite = favorites.some(fav => fav.id === property.id);

  return (
    <div className="container mx-auto py-8 px-4 max-w-7xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content (Images, Description, Amenities) */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <PropertyGallery images={property.images} title={property.title} />
          
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold">About this property</h2>
            <p className="text-lg leading-relaxed text-muted-foreground whitespace-pre-line">
              {property.description}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold">Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {property.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar (Pricing, Info, CTAs) */}
        <div className="flex flex-col gap-6">
          <Card className="sticky top-24 border-none shadow-lg">
            <CardContent className="p-6 flex flex-col gap-6">
              <div className="flex justify-between items-start gap-4">
                <div className="flex flex-col gap-1">
                  <Badge variant="secondary" className="w-fit">{property.status}</Badge>
                  <h1 className="text-3xl font-bold">{property.title}</h1>
                  <div className="flex items-center text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>{property.location}</span>
                  </div>
                </div>
                {property.badge !== 'None' && (
                  <Badge className="bg-primary hover:bg-primary/90">{property.badge}</Badge>
                )}
              </div>

              <div className="text-4xl font-bold text-primary">
                {formatPrice(property.price)}
              </div>

              <hr className="border-border" />

              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center gap-1 p-2 rounded-lg bg-muted/30">
                  <Bed className="h-5 w-5 text-muted-foreground" />
                  <span className="font-semibold">{property.beds}</span>
                  <span className="text-xs text-muted-foreground uppercase">Beds</span>
                </div>
                <div className="flex flex-col items-center gap-1 p-2 rounded-lg bg-muted/30">
                  <Bath className="h-5 w-5 text-muted-foreground" />
                  <span className="font-semibold">{property.baths}</span>
                  <span className="text-xs text-muted-foreground uppercase">Baths</span>
                </div>
                <div className="flex flex-col items-center gap-1 p-2 rounded-lg bg-muted/30">
                  <Maximize className="h-5 w-5 text-muted-foreground" />
                  <span className="font-semibold truncate w-full text-center">{formatArea(property.area)}</span>
                  <span className="text-xs text-muted-foreground uppercase">Area</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 mt-2">
                <Button size="lg" className="w-full text-lg font-semibold py-6">
                  Schedule a Visit
                </Button>
                <Button size="lg" variant="outline" className="w-full text-lg font-semibold py-6">
                  Contact Agent
                </Button>
              </div>

              <div className="flex gap-2 mt-2">
                <FavoriteButton 
                  propertyId={property.id} 
                  initialIsFavorite={isFavorite} 
                  userId={userId} 
                />
                <Button variant="ghost" className="flex-1 flex gap-2">
                  <Share2 className="h-5 w-5" />
                  Share
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
