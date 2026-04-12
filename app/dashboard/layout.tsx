import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { DashboardHeader } from '@/components/dashboard-header'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />
      
      <div className='flex flex-1 max-w-7xl mx-auto w-full px-6 lg:px-12 py-8 gap-8'>
        {/* Desktop Sidebar */}
        <aside className='hidden md:block w-64 flex-shrink-0'>
          <div className='sticky top-32'>
            <DashboardSidebar className='rounded-3xl border shadow-soft bg-card' />
          </div>
        </aside>

        <div className='flex-1 flex flex-col min-w-0'>
          <header className='flex items-center gap-4 mb-8'>
            {/* Mobile Sidebar Trigger */}
            <Sheet>
              <SheetTrigger
                render={(props) => (
                  <Button {...props} variant='ghost' size='icon' className='md:hidden'>
                    <Menu className='size-6 text-foreground' />
                    <span className='sr-only'>Toggle Menu</span>
                  </Button>
                )}
              />
              <SheetContent side='left' className='p-0 w-72 border-none'>
                <DashboardSidebar className='h-full border-none rounded-none' />
              </SheetContent>
            </Sheet>
            
            <div className='flex-1'>
              <DashboardHeader />
            </div>
          </header>
          
          <main className='flex-1'>
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
