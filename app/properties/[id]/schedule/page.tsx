import { fetchPropertyById } from '@/lib/user-actions';
import { SiteHeader } from '@/components/site-header';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, MapPin, Bed, Bath, Maximize2, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';
import { VisitScheduler } from '@/components/visit-scheduler';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ScheduleVisitPage({ params }: Props) {
  const { id } = await params;
  const property = await fetchPropertyById(id);

  if (!property) {
    return (
      <div className="min-h-screen bg-clear-day">
        <SiteHeader />
        <div className="max-w-7xl mx-auto py-24 text-center">
          <h1 className="text-3xl font-light">Property Not Found</h1>
          <Link 
            href="/properties"
            className={cn(buttonVariants({ variant: "outline" }), "mt-6")}
          >
            Back to Listings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-clear-day dark:bg-background flex flex-col antialiased selection:bg-mosque/20 selection:text-mosque">
      <SiteHeader />
      
      <main className="flex-grow flex flex-col items-center py-12 px-4 md:px-8">
        <div className="w-full max-w-7xl mb-8">
          <Link 
            href={`/properties/${id}`}
            className={cn(buttonVariants({ variant: "ghost" }), "group text-nordic-dark/60 hover:text-mosque p-0 hover:bg-transparent")}
          >
            <ChevronLeft className="size-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to property details</span>
          </Link>
        </div>

        <div className="w-full max-w-6xl bg-white dark:bg-card rounded-2xl shadow-premium overflow-hidden flex flex-col md:flex-row border border-nordic-dark/5">
          {/* Left Side: Property Summary */}
          <div className="w-full md:w-5/12 bg-nordic-dark/[0.02] dark:bg-nordic-dark/20 p-8 lg:p-10 flex flex-col gap-8 relative border-r border-nordic-dark/5">
            <div className="relative group cursor-pointer overflow-hidden rounded-xl shadow-md aspect-[4/3]">
              <Image 
                src={property.main_image || property.images?.[0] || ''} 
                alt={property.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase text-mosque">
                {property.status}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-nordic-dark dark:text-white leading-tight">{property.title}</h2>
                <p className="text-nordic-muted mt-2 flex items-center gap-1 text-sm">
                  <MapPin className="size-4 text-mosque/60" />
                  {property.address || property.location}
                </p>
              </div>

              <div className="flex items-center justify-between py-6 border-y border-nordic-dark/10">
                <div className="flex flex-col">
                  <span className="text-[10px] text-nordic-muted uppercase tracking-widest font-bold mb-1">Price</span>
                  <span className="text-2xl font-bold text-mosque">{formatPrice(property.price)}{property.status === 'For Rent' && <span className="text-sm font-normal text-nordic-muted ml-1">/mo</span>}</span>
                </div>
                <div className="flex items-center gap-4 text-nordic-dark/70 dark:text-nordic-muted">
                  <div className="flex flex-col items-center gap-1">
                    <Bed className="size-5 text-mosque/40" />
                    <span className="text-[10px] font-bold uppercase tracking-tighter">{property.beds} Beds</span>
                  </div>
                  <div className="w-px h-8 bg-nordic-dark/10"></div>
                  <div className="flex flex-col items-center gap-1">
                    <Bath className="size-5 text-mosque/40" />
                    <span className="text-[10px] font-bold uppercase tracking-tighter">{property.baths} Baths</span>
                  </div>
                  <div className="w-px h-8 bg-nordic-dark/10"></div>
                  <div className="flex flex-col items-center gap-1">
                    <Maximize2 className="size-5 text-mosque/40" />
                    <span className="text-[10px] font-bold uppercase tracking-tighter">{property.area} m²</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <div className="size-12 rounded-full bg-nordic-dark/5 dark:bg-white/10 flex items-center justify-center border border-nordic-dark/10 overflow-hidden">
                  <Image 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjW8nnOPHp1gOZTOS7qhMHvipD0b7viW3jmd_eAxFO7faa8rI-l2bjqTkw5xsGNAAnbxLfoLrJwf86iz_rvrcWZ1PFCBbsJs6F9fVADumsgd1pH2AorRGRV9YWFsvenDLX89W1nX6Lmk8xN6BS-BGAypyNgxlEtcnDxTSovjH9JsrUcwKHPTLVfJpIjQE_c2pIKScAf2WlFi5sf861r5TKZaownHpiub2sbluHlfsR2sZFQCxs5Lgy6J78tn3e1OQ_hBGy1V0_ueE" 
                    alt="Agent" 
                    width={48} 
                    height={48}
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs text-nordic-muted font-bold uppercase tracking-widest">Hosted by</p>
                  <p className="text-nordic-dark dark:text-white font-semibold">Sarah Jenkins</p>
                </div>
                <Button variant="outline" size="icon" className="ml-auto rounded-full border-nordic-dark/10 text-mosque hover:bg-mosque/5">
                  <MessageSquare className="size-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Right Side: Scheduler Form */}
          <div className="w-full md:w-7/12 p-8 lg:p-10 flex flex-col">
            <VisitScheduler propertyId={id} propertyTitle={property.title} />
          </div>
        </div>
      </main>
    </div>
  );
}
