'use client';

import * as React from 'react';
import { Property } from '@/lib/mock-data';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';

interface DeletePropertyDialogProps {
  property: Property | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (propertyId: string) => void;
}

/**
 * Confirmation dialog for deleting a property.
 * 
 * @param {DeletePropertyDialogProps} props - Component props.
 * @returns {JSX.Element | null} The rendered dialog or null if no property is selected.
 */
export function DeletePropertyDialog({ property, open, onOpenChange, onConfirm }: DeletePropertyDialogProps) {
  if (!property) return null;

  return (
    <ConfirmDialog
      title='Delete Property'
      description={
        <>
          Are you sure you want to delete <span className='font-semibold text-slate-900'>{property.title}</span>? This action cannot be undone.
        </>
      }
      confirmLabel='Delete Property'
      variant='destructive'
      open={open}
      onOpenChange={onOpenChange}
      onConfirm={() => onConfirm(property.id)}
    />
  );
}
