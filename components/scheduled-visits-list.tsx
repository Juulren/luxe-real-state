'use client';

import { ScheduledVisit } from '@/lib/mock-data';
import Image from 'next/image';
import { Calendar, MapPin, Clock, MoreVertical } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface ScheduledVisitsListProps {
  visits: ScheduledVisit[];
  onReschedule?: (id: string) => void;
  onCancel?: (id: string) => void;
}

/**
 * Component to display a list of user's scheduled property visits.
 */
export function ScheduledVisitsList({ visits, onReschedule, onCancel }: ScheduledVisitsListProps) {
  if (visits.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center bg-muted/30 rounded-2xl border border-dashed border-muted-foreground/20">
        <div className="text-4xl mb-4">🗓️</div>
        <h3 className="text-xl font-bold text-foreground">No scheduled visits</h3>
        <p className="text-muted-foreground mt-2 max-w-xs">
          You haven't scheduled any property tours yet.
        </p>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Upcoming': return 'bg-blue-100 text-blue-700';
      case 'Completed': return 'bg-green-100 text-green-700';
      case 'Cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-4">
      {visits.map((visit) => (
        <div key={visit.id} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-primary/5 hover:border-primary/20 transition-all group">
          <div className="relative h-20 w-20 sm:h-24 sm:w-24 flex-shrink-0 rounded-lg overflow-hidden">
            <Image
              src={visit.propertyImage}
              alt={visit.propertyName}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          
          <div className="flex-1 min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-[#19322F] truncate">{visit.propertyName}</h3>
              <Badge variant="secondary" className={getStatusColor(visit.status)}>
                {visit.status}
              </Badge>
            </div>
            
            <p className="text-sm text-muted-foreground flex items-center gap-1 truncate">
              <MapPin className="h-3 w-3" /> {visit.propertyLocation}
            </p>
            
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <div className="flex items-center gap-1.5 text-sm text-[#19322F]/80">
                <Calendar className="h-4 w-4 text-[#006655]" />
                {formatDate(visit.visitDate)}
              </div>
              <div className="flex items-center gap-1.5 text-sm text-[#19322F]/80">
                <Clock className="h-4 w-4 text-[#006655]" />
                {formatTime(visit.visitDate)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            {visit.status === 'Upcoming' && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  }
                />
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onReschedule?.(visit.id)}>
                    Reschedule
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="text-destructive focus:text-destructive"
                    onClick={() => onCancel?.(visit.id)}
                  >
                    Cancel Visit
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            <Button variant="outline" size="sm" className="hidden sm:flex rounded-full border-[#19322F]/10 text-[#19322F]">
              Details
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
