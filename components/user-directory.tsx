import { User } from "@/lib/user-actions"
import { UserCard } from "./user-card"

interface UserDirectoryProps {
  users: User[]
}

export function UserDirectory({ users }: UserDirectoryProps) {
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
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  )
}
