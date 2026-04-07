import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { LayoutDashboard, LogOut, User, Settings } from 'lucide-react'

export function UserNav() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="relative h-8 w-8 rounded-full outline-none hover:opacity-80 transition-opacity">
        <Avatar className="h-8 w-8">
          <AvatarImage src="/avatars/alex.jpg" alt="Alex Rivera" />
          <AvatarFallback className="bg-primary/10 text-primary font-medium">AR</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none text-foreground">Alex Rivera</p>
              <p className="text-xs leading-none text-muted-foreground">
                alex@luxeestate.com
              </p>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            render={
              <Link href="/dashboard" className="cursor-pointer flex items-center">
                <LayoutDashboard className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>Dashboard</span>
              </Link>
            }
          />
          <DropdownMenuItem
            render={
              <Link href="/profile" className="cursor-pointer flex items-center">
                <User className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>Profile</span>
              </Link>
            }
          />
          <DropdownMenuItem className="cursor-pointer">
            <Settings className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer text-destructive focus:text-destructive">
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
