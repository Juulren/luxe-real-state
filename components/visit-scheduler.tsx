'use client';

import * as React from 'react';
import { Button } from './ui/button';
import { buttonVariants } from './ui/button-variants';
import { Textarea } from './ui/textarea';
import { ChevronLeft, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { submitInquiry } from '@/lib/user-actions';
import { useSocialAuth } from '@/hooks/use-social-auth';

interface VisitSchedulerProps {
  propertyId: string;
  propertyTitle: string;
}

export function VisitScheduler({ propertyId, propertyTitle }: VisitSchedulerProps) {
  const { user } = useSocialAuth();
  const [selectedDate, setSelectedDate] = React.useState<number | null>(8); // Mocking Oct 8
  const [selectedTime, setSelectedTime] = React.useState<string | null>('10:00 AM');
  const [message, setMessage] = React.useState('');
  const [isSubmitting, setIsLoading] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dates = Array.from({ length: 14 }, (_, i) => i + 28); // 28, 29, 30, 1, 2...
  
  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', 
    '11:30 AM', '01:00 PM', '02:00 PM', '03:30 PM'
  ];

  const handleSubmit = async () => {
    if (!selectedDate || !selectedTime) return;
    setIsLoading(true);

    try {
      await submitInquiry({
        property_id: propertyId,
        user_name: user?.user_metadata?.full_name || 'Guest User',
        user_email: user?.email || 'guest@example.com',
        message: message,
        preferred_date: `2023-10-0${selectedDate} ${selectedTime}`,
        type: 'Visit'
      });
      setIsSuccess(true);
    } catch (error) {
      console.error('Error scheduling visit:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center text-center gap-6 py-12">
        <div className="size-20 rounded-full bg-mosque/10 flex items-center justify-center text-mosque">
          <CheckCircle2 className="size-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-nordic-dark dark:text-white">Visit Scheduled!</h2>
          <p className="text-nordic-muted max-w-sm">
            Your viewing for <strong>{propertyTitle}</strong> on October {selectedDate} at {selectedTime} has been confirmed.
          </p>
        </div>
        <Link 
          href="/dashboard"
          className={cn(buttonVariants({ variant: "default" }), "bg-mosque hover:bg-mosque/90 text-white rounded-xl px-8 py-6 h-auto")}
        >
          Go to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-grow">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-nordic-dark dark:text-white mb-2">Schedule a Viewing</h1>
        <p className="text-nordic-muted">Choose a date and time to tour the property in person.</p>
      </div>

      <div className="mb-10">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-bold text-nordic-dark dark:text-white uppercase tracking-widest">October 2023</h3>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="size-8 rounded-full border-nordic-dark/10">
              <ChevronLeft className="size-4" />
            </Button>
            <Button variant="outline" size="icon" className="size-8 rounded-full border-nordic-dark/10">
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-y-2 gap-x-1 text-center mb-4">
          {days.map(day => (
            <div key={day} className="text-[10px] font-bold text-nordic-muted uppercase tracking-tighter py-2">{day}</div>
          ))}
          {dates.map((date, i) => {
            const isCurrentMonth = i > 2;
            const displayDate = isCurrentMonth ? date - 30 : date;
            const isSelected = selectedDate === displayDate && isCurrentMonth;
            const isPast = !isCurrentMonth;

            return (
              <button
                key={i}
                onClick={() => !isPast && setSelectedDate(displayDate)}
                disabled={isPast}
                className={cn(
                  "text-sm py-2.5 rounded-xl transition-all relative font-medium",
                  isPast && "text-nordic-muted/30 cursor-not-allowed",
                  !isPast && !isSelected && "text-nordic-dark/70 hover:bg-nordic-dark/5",
                  isSelected && "bg-mosque text-white font-bold shadow-lg shadow-mosque/30 scale-105 z-10"
                )}
              >
                {displayDate}
                {isSelected && <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 size-1 bg-white rounded-full"></span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-10">
        <h3 className="text-sm font-bold text-nordic-dark dark:text-white uppercase tracking-widest mb-6">Available Times</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {timeSlots.map(time => {
            const isSelected = selectedTime === time;
            const isUnavailable = time === '01:00 PM'; // Mock unavailable

            return (
              <button
                key={time}
                onClick={() => !isUnavailable && setSelectedTime(time)}
                disabled={isUnavailable}
                className={cn(
                  "py-3 px-4 rounded-xl text-xs font-semibold border transition-all",
                  isUnavailable && "border-nordic-dark/5 text-nordic-muted/30 cursor-not-allowed opacity-50 line-through",
                  !isUnavailable && !isSelected && "border-nordic-dark/10 text-nordic-dark/60 hover:border-mosque hover:text-mosque",
                  isSelected && "bg-mosque/10 border-mosque text-mosque shadow-sm"
                )}
              >
                {time}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-10">
        <label htmlFor="message" className="block text-sm font-bold text-nordic-dark dark:text-white uppercase tracking-widest mb-3">
          Message for the agent <span className="text-nordic-muted font-normal normal-case ml-1">(Optional)</span>
        </label>
        <Textarea
          id="message"
          placeholder="Any specific questions or requests?"
          className="min-h-[100px] rounded-xl border-nordic-dark/10 bg-nordic-dark/[0.02] focus-visible:ring-mosque resize-none text-sm"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <div className="mt-auto pt-8 border-t border-nordic-dark/5 flex items-center justify-end gap-6">
        <Button variant="ghost" className="text-nordic-muted hover:text-nordic-dark font-semibold">
          Cancel
        </Button>
        <Button 
          onClick={handleSubmit}
          disabled={!selectedDate || !selectedTime || isSubmitting}
          className="bg-mosque hover:bg-mosque/90 text-white font-bold py-6 px-10 rounded-xl shadow-lg shadow-mosque/20 transition-all hover:-translate-y-0.5 flex items-center gap-2"
        >
          {isSubmitting ? 'Confirming...' : (
            <>
              <span>Confirm Visit</span>
              <ArrowRight className="size-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
