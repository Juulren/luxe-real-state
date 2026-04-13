'use client';

import { ScheduledVisit } from '@/lib/mock-data';
import Image from 'next/image';
import { Calendar, MapPin, Clock, MoreVertical, Navigation, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { buttonVariants } from '@/components/ui/button-variants';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface ScheduledVisitsListProps {
  visits: ScheduledVisit[];
  onReschedule?: (id: string) => void;
  onCancel?: (id: string) => void;
}

/**
 * Component to display a list of user's scheduled property visits.
 * Refined for Luxe aesthetic.
 */
export function ScheduledVisitsList({ visits, onReschedule, onCancel }: ScheduledVisitsListProps) {
  if (visits.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center bg-white rounded-[2.5rem] border border-nordic-dark/5 shadow-soft">
        <div className="w-20 h-20 bg-hint-green rounded-full flex items-center justify-center mb-6">
          <Calendar className="h-10 w-10 text-mosque" />
        </div>
        <h3 className="text-2xl font-light text-nordic-dark">No scheduled visits</h3>
        <p className="text-nordic-muted mt-2 max-w-xs font-light">
          You haven&apos;t scheduled any property tours yet.
        </p>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-2 h-8 bg-mosque rounded-full"></div>
        <h2 className="text-3xl font-light">Upcoming Visits</h2>
      </div>
      
      {visits.map((visit) => (
        <div key={visit.id} className="flex flex-col md:flex-row bg-white p-3 rounded-[2rem] border border-nordic-dark/5 items-center hover:shadow-soft transition-all group shadow-card">
          <div className="w-full md:w-56 h-40 md:h-32 rounded-2xl overflow-hidden shrink-0 relative">
            <Image
              src={visit.propertyImage}
              alt={visit.propertyName}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-nordic-dark/10 group-hover:bg-transparent transition-colors duration-500"></div>
          </div>
          
          <div className="flex-1 p-6 flex flex-col md:flex-row justify-between items-start md:items-center w-full gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-mosque font-bold text-xs uppercase tracking-[0.15em]">
                <Calendar className="h-4 w-4" /> {formatDate(visit.visitDate)} at {formatTime(visit.visitDate)}
              </div>
              <h4 className="text-xl font-bold text-nordic-dark">{visit.propertyName}</h4>
              <p className="text-nordic-muted text-sm flex items-center gap-1.5 font-light">
                <MapPin className="h-3.5 w-3.5 text-mosque/60" /> {visit.propertyLocation}
              </p>
            </div>

            <div className="flex gap-3 w-full md:w-auto">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={(props) => (
                    <button 
                      {...props}
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "flex-1 md:flex-none px-6 rounded-full border-nordic-dark/10 text-nordic-dark hover:bg-nordic-dark/5 font-bold text-xs uppercase tracking-widest h-11 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-mosque"
                      )}
                    >
                      Reschedule
                    </button>
                  )}
                />
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onReschedule?.(visit.id)}>
                    Pick a new date
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="text-destructive focus:text-destructive"
                    onClick={() => onCancel?.(visit.id)}
                  >
                    Cancel Visit
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              
              <Button className="flex-1 md:flex-none px-6 rounded-full bg-mosque text-white hover:bg-nordic-dark transition-all font-bold text-xs uppercase tracking-widest h-11 shadow-lg shadow-mosque/20 gap-2">
                <Navigation className="h-3.5 w-3.5" />
                Directions
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
