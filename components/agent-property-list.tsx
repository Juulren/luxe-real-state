'use client';

import Image from 'next/image';
import { Property } from '@/lib/mock-data';
import { formatPrice } from '@/lib/utils';
import { Bed, Bath, Edit, Trash2 } from 'lucide-react';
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

interface AgentPropertyListProps {
  properties: Property[];
  onDelete?: (property: Property) => void;
}

/**
 * Component for displaying a list of properties for an agent.
 *
 * @param {AgentPropertyListProps} props The properties for the component.
 * @returns {JSX.Element} The rendered component.
 */
export function AgentPropertyList({ properties, onDelete }: AgentPropertyListProps) {
  if (properties.length === 0) {
    return (
      <div className='flex flex-col items-center justify-center py-12 bg-white rounded-xl border border-dashed border-gray-300 text-center'>
        <p className='text-muted-foreground'>No properties found in your portfolio.</p>
      </div>
    );
  }

  return (
    <div className='bg-white rounded-xl shadow-sm border border-primary/10 overflow-hidden'>
      <Table>
        <TableHeader className='bg-gray-50/50'>
          <TableRow>
            <TableHead className='w-[40%]'>Property Details</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className='text-right'>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {properties.map((property) => (
            <TableRow key={property.id} className='group hover:bg-muted/30'>
              <TableCell>
                <div className='flex gap-4 items-center'>
                  <div className='relative h-16 w-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 border'>
                    <Image
                      src={property.images[0] || '/properties/placeholder.svg'}
                      alt={property.title}
                      fill
                      className='object-cover transition-transform group-hover:scale-105'
                    />
                  </div>
                  <div className='space-y-1'>
                    <h3 className='font-bold text-nordic group-hover:text-primary transition-colors truncate max-w-[200px]'>
                      {property.title}
                    </h3>
                    <p className='text-xs text-muted-foreground truncate max-w-[200px]'>
                      {property.location}
                    </p>
                    <div className='flex items-center gap-3 text-[10px] text-muted-foreground uppercase tracking-wider'>
                      <span className='flex items-center gap-1'><Bed className='h-3 w-3' /> {property.beds} Beds</span>
                      <span className='flex items-center gap-1'><Bath className='h-3 w-3' /> {property.baths} Baths</span>
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className='font-semibold text-nordic'>{formatPrice(property.price)}</div>
              </TableCell>
              <TableCell>
                <Badge 
                  variant={property.status === 'For Sale' ? 'default' : 'secondary'}
                  className={
                    property.status === 'For Sale' ? 'bg-hint-green text-primary hover:bg-hint-green/80' : 
                    property.status === 'For Rent' ? 'bg-orange-100 text-orange-700 hover:bg-orange-100/80' : ''
                  }
                >
                  {property.status}
                </Badge>
              </TableCell>
              <TableCell className='text-right'>
                <div className='flex justify-end gap-1'>
                  <Button variant='ghost' size='icon' className='h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/5'>
                    <Edit className='h-4 w-4' />
                    <span className='sr-only'>Edit</span>
                  </Button>
                  <Button 
                    variant='ghost' 
                    size='icon' 
                    className='h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/5'
                    onClick={() => onDelete?.(property)}
                  >
                    <Trash2 className='h-4 w-4' />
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
