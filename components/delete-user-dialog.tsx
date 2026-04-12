"use client"

import * as React from "react"
import { User } from "@/lib/user-actions"
import { ConfirmDialog } from "@/components/ui/confirm-dialog"

interface DeleteUserDialogProps {
  user: User | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (userId: string) => void
}

export function DeleteUserDialog({ user, open, onOpenChange, onConfirm }: DeleteUserDialogProps) {
  if (!user) return null

  return (
    <ConfirmDialog
      title="Delete User"
      description={
        <>
          Are you sure you want to delete <span className="font-semibold text-slate-900">{user.full_name}</span>? This action cannot be undone.
        </>
      }
      confirmLabel="Delete User"
      variant="destructive"
      open={open}
      onOpenChange={onOpenChange}
      onConfirm={() => onConfirm(user.id)}
    />
  )
}
