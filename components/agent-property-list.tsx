'use client';

import Image from 'next/image';
import { Property } from '@/lib/mock-data';
import { formatPrice } from '@/lib/utils';
import { Bed, Bath, Edit, Trash2, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

interface AgentPropertyListProps {
  properties: Property[];
  onDelete?: (property: Property) => void;
}

/**
 * Component for displaying a list of properties for an agent.
 * Refined for Luxe aesthetic.
 */
export function AgentPropertyList({ properties, onDelete }: AgentPropertyListProps) {
  if (properties.length === 0) {
    return (
      <div className='flex flex-col items-center justify-center py-24 bg-card rounded-[2rem] border border-dashed text-center shadow-soft'>
        <div className="size-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <MapPin data-icon="inline-start" className="size-8 text-muted-foreground/40" />
        </div>
        <p className='text-muted-foreground font-light'>No properties found in your portfolio.</p>
      </div>
    );
  }

  return (
    <div className='bg-card rounded-[2rem] shadow-soft border overflow-hidden'>
      <Table>
        <TableHeader className='bg-muted/30'>
          <TableRow className="border-b">
            <TableHead className='w-[45%] px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60'>Property Details</TableHead>
            <TableHead className='py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60'>Price</TableHead>
            <TableHead className='py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60'>Status</TableHead>
            <TableHead className='text-right px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60'>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {properties.map((property) => (
            <TableRow key={property.id} className='group hover:bg-primary/[0.02] border-b transition-colors'>
              <TableCell className="px-8 py-6">
                <div className='flex gap-6 items-center'>
                  <div className='relative h-20 w-32 flex-shrink-0 rounded-2xl overflow-hidden bg-muted border'>
                    <Image
                      src={property.main_image || property.images[0] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop'}
                      alt={property.title}
                      fill
                      className='object-cover transition-transform duration-700 group-hover:scale-110'
                    />
                  </div>
                  <div className='flex flex-col gap-1.5'>
                    <h3 className='font-bold text-lg text-foreground group-hover:text-primary transition-colors truncate max-w-[300px]'>
                      {property.title}
                    </h3>
                    <div className='flex items-center gap-1.5 text-muted-foreground text-xs font-light'>
                      <MapPin data-icon="inline-start" className='size-3.5 text-primary/60' />
                      <span className="truncate">{property.address || property.location}</span>
                    </div>
                    <div className='flex items-center gap-4 pt-1'>
                      <span className='flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60'><Bed data-icon="inline-start" className='size-3.5 text-primary/40' /> {property.beds}</span>
                      <span className='flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60'><Bath data-icon="inline-start" className='size-3.5 text-primary/40' /> {property.baths}</span>
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-6">
                <div className='font-bold text-lg'>{formatPrice(property.price)}</div>
                {property.status === 'For Rent' && <div className='text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest'>Per Month</div>}
              </TableCell>
              <TableCell className="py-6">
                <Badge variant={property.status === 'For Sale' ? 'default' : 'secondary'} className="text-[10px] font-bold px-2.5 py-1 rounded shadow-sm">
                  {property.status.toUpperCase()}
                </Badge>
              </TableCell>
              <TableCell className='text-right px-8 py-6'>
                <div className='flex justify-end gap-2'>
                  <Button variant='ghost' size='icon' className='size-10 rounded-xl text-muted-foreground/40 hover:text-primary hover:bg-primary/5 transition-all'>
                    <Edit data-icon="inline-start" className='size-5' />
                    <span className='sr-only'>Edit</span>
                  </Button>
                  <Button 
                    variant='ghost' 
                    size='icon' 
                    className='size-10 rounded-xl text-muted-foreground/40 hover:text-destructive hover:bg-destructive/5 transition-all'
                    onClick={() => onDelete?.(property)}
                  >
                    <Trash2 data-icon="inline-start" className='size-5' />
                    <span className='sr-only'>Delete</span>
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
