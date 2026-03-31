'use client';

import * as React from 'react';
import { Property } from '@/lib/mock-data';
import { AgentPropertyList } from './agent-property-list';
import { AgentPagination } from './agent-pagination';
import { DeletePropertyDialog } from './delete-property-dialog';
import { deleteProperty } from '@/lib/user-actions';
import { useRouter } from 'next/navigation';

interface AgentPropertyManagementProps {
  properties: Property[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
}

/**
 * Component for managing properties as an agent, including list, pagination, and deletion.
 *
 * @param {AgentPropertyManagementProps} props The properties for the component.
 * @returns {JSX.Element} The rendered component.
 */
export function AgentPropertyManagement({ 
  properties, 
  totalCount, 
  currentPage, 
  pageSize 
}: AgentPropertyManagementProps) {
  const [propertyToDelete, setPropertyToDelete] = React.useState<Property | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false);
  const router = useRouter();

  const handleDeleteClick = (property: Property) => {
    setPropertyToDelete(property);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async (propertyId: string) => {
    const error = await deleteProperty(propertyId);
    if (!error) {
      setIsDeleteDialogOpen(false);
      setPropertyToDelete(null);
      // Use router.refresh() to re-fetch Server Component data
      router.refresh();
    } else {
      // Handle error (e.g., toast or console)
      console.error('Failed to delete property:', error);
    }
  };

  return (
    <>
      <AgentPropertyList 
        properties={properties} 
        onDelete={handleDeleteClick} 
      />
      
      <AgentPagination 
        currentPage={currentPage}
        pageSize={pageSize}
        totalCount={totalCount}
      />

      <DeletePropertyDialog
        property={propertyToDelete}
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}
