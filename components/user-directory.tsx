import { User } from "@/lib/user-actions"
import { UserCard } from "./user-card"
import { Skeleton } from "@/components/ui/skeleton"
import { AlertCircle } from "lucide-react"

interface UserDirectoryProps {
  users: User[]
  loading?: boolean
  error?: string | null
  onViewProfile?: (userId: string) => void
  onEditUser?: (userId: string) => void
  onDeleteUser?: (userId: string) => void
}

export function UserDirectory({ 
  users, 
  loading, 
  error, 
  onViewProfile, 
  onEditUser, 
  onDeleteUser 
}: UserDirectoryProps) {
  if (loading) {
    return (
      <div className="flex flex-col gap-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} data-testid="user-skeleton" className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl gap-4">
            <div className="flex items-center gap-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-48" />
              </div>
            </div>
            <div className="flex gap-1">
              <Skeleton className="h-9 w-9 rounded-md" />
              <Skeleton className="h-9 w-9 rounded-md" />
              <Skeleton className="h-9 w-9 rounded-md" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center gap-3 p-6 bg-red-50 border border-red-100 rounded-xl text-red-800">
        <AlertCircle className="h-5 w-5 flex-shrink-0" />
        <div className="flex flex-col">
          <p className="text-sm font-semibold">Error Loading Users</p>
          <p className="text-sm opacity-90">{error}</p>
        </div>
      </div>
    )
  }

  if (users.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white border border-dashed border-slate-300 rounded-xl">
        <p className="text-slate-500 font-medium text-lg">No users found</p>
        <p className="text-slate-400 text-sm mt-1">There are currently no users in the directory matching your criteria.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {users.map((user) => (
        <UserCard 
          key={user.id} 
          user={user} 
          onViewProfile={onViewProfile}
          onEditUser={onEditUser}
          onDeleteUser={onDeleteUser}
        />
      ))}
    </div>
  )
}
