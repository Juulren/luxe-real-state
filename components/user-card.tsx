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
    <div className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:shadow-sm transition-shadow">
      <div className="flex items-center gap-4">
        <Avatar className="h-12 w-12 border border-slate-100">
          <AvatarImage src={user.avatar_url} alt={user.full_name} />
          <AvatarFallback className="bg-slate-50 text-slate-600 font-medium">
            {getInitials(user.full_name)}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold text-slate-900">{user.full_name}</span>
            <Badge variant="outline" className={`${getRoleColor(user.role)} font-medium text-[10px] h-5`}>
              {user.role}
            </Badge>
          </div>
          <span className="text-sm text-slate-500">{user.email}</span>
        </div>
      </div>

      <div className="flex items-center gap-1">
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
