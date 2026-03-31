import { fetchPropertyById } from '@/lib/user-actions';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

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

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold mb-4">{property.title}</h1>
      <p className="text-xl text-muted-foreground mb-8">{property.location}</p>
      {/* Rest of the UI will be implemented in Phase 2 */}
    </div>
  );
}
