import { Bell, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export function DashboardHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b px-8 bg-card">
      <div className="relative w-full max-w-md">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search listings, inquiries..."
          className="w-full bg-background pl-9 md:w-2/3 lg:w-full"
          aria-label="search"
        />
      </div>
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" aria-label="notifications" className="relative">
          <Bell className="h-5 w-5 text-muted-foreground" />
          <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-primary" />
        </Button>
        <div className="flex items-center gap-3 border-l pl-4 ml-2">
          <div className="flex flex-col items-end text-sm">
            <span className="font-semibold text-foreground">Alex Rivera</span>
            <span className="text-xs text-muted-foreground">Property Agent</span>
          </div>
          <Avatar>
            <AvatarImage src="/avatars/alex.jpg" alt="Alex Rivera" />
            <AvatarFallback className="bg-primary/10 text-primary font-medium">AR</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
