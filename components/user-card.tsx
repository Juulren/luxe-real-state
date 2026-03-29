import { User } from "@/lib/user-actions"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye, Edit, Trash2 } from "lucide-react"

interface UserCardProps {
  user: User
  onViewProfile?: (userId: string) => void
  onEditUser?: (userId: string) => void
  onDeleteUser?: (userId: string) => void
}

export function UserCard({ user, onViewProfile, onEditUser, onDeleteUser }: UserCardProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Admin":
        return "bg-red-50 text-red-700 border-red-200"
      case "Agent":
        return "bg-blue-50 text-blue-700 border-blue-200"
      default:
        return "bg-slate-50 text-slate-700 border-slate-200"
    }
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:shadow-sm transition-shadow gap-4 sm:gap-0">
      <div className="flex items-center gap-4 min-w-0">
        <Avatar className="h-12 w-12 border border-slate-100 flex-shrink-0">
          <AvatarImage src={user.avatar_url} alt={user.full_name} />
          <AvatarFallback className="bg-slate-50 text-slate-600 font-medium">
            {getInitials(user.full_name)}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-base font-semibold text-slate-900 truncate">{user.full_name}</span>
            <Badge variant="outline" className={`${getRoleColor(user.role)} font-medium text-[10px] h-5 flex-shrink-0`}>
              {user.role}
            </Badge>
          </div>
          <span className="text-sm text-slate-500 truncate">{user.email}</span>
        </div>
      </div>

      <div className="flex items-center gap-1 self-end sm:self-center">
        <Button 
          variant="ghost" 
          size="icon" 
          aria-label="View Profile" 
          className="h-9 w-9"
          onClick={() => onViewProfile?.(user.id)}
        >
          <Eye className="h-4.5 w-4.5 text-slate-500" />
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          aria-label="Edit User" 
          className="h-9 w-9"
          onClick={() => onEditUser?.(user.id)}
        >
          <Edit className="h-4.5 w-4.5 text-slate-500" />
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          aria-label="Delete User" 
          className="h-9 w-9 hover:bg-red-50 hover:text-red-600"
          onClick={() => onDeleteUser?.(user.id)}
        >
          <Trash2 className="h-4.5 w-4.5 text-red-500" />
        </Button>
      </div>
    </div>
  )
}
