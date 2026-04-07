import { AgentSidebar } from '@/components/agent-sidebar';
import { DashboardHeader } from '@/components/dashboard-header';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

/**
 * Layout component for the agent dashboard.
 * @param props - The component props.
 * @returns The rendered layout.
 */
export default function AgentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='flex h-screen bg-background'>
      {/* Desktop Sidebar */}
      <AgentSidebar className='hidden md:flex' />
      
      <div className='flex flex-1 flex-col overflow-hidden'>
        <header className='flex h-16 items-center border-b bg-card px-4 md:px-0'>
          {/* Mobile Sidebar Trigger */}
          <Sheet>
            <SheetTrigger
              render={
                <Button variant='ghost' size='icon' className='md:hidden mr-2'>
                  <Menu className='h-5 w-5' />
                  <span className='sr-only'>Toggle Menu</span>
                </Button>
              }
            />
            <SheetContent side='left' className='p-0 w-64'>
              <AgentSidebar className='border-none' />
            </SheetContent>
          </Sheet>
          
          <div className='flex-1'>
            <DashboardHeader />
          </div>
        </header>
        
        <main className='flex-1 overflow-y-auto bg-muted/30 p-4 md:p-8'>
          <div className='max-w-7xl mx-auto'>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
