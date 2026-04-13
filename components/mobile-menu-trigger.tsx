'use client';

import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SheetTrigger } from '@/components/ui/sheet';

export function MobileMenuTrigger() {
  return (
    <SheetTrigger
      render={(props) => (
        <button 
          {...props} 
          className="md:hidden p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors outline-none focus-visible:ring-2 focus-visible:ring-mosque"
        >
          <Menu className='size-6 text-foreground' />
          <span className='sr-only'>Toggle Menu</span>
        </button>
      )}
    />
  );
}
