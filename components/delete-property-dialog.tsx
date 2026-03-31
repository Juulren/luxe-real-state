'use client';

import * as React from 'react';
import { Property } from '@/lib/mock-data';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-[425px]'>
        <DialogHeader>
          <DialogTitle>Delete Property</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete <span className='font-semibold text-slate-900'>{property.title}</span>? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className='gap-2 sm:gap-0'>
          <Button variant='outline' onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant='destructive' onClick={() => onConfirm(property.id)}>
            Delete Property
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
