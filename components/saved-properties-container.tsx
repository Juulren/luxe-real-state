'use client';

import { useState } from 'react';
import { Property } from '@/lib/mock-data';
import { SavedPropertiesGrid } from './saved-properties-grid';
import { removeFavorite } from '@/lib/user-actions';
import { useRouter } from 'next/navigation';

interface SavedPropertiesContainerProps {
  initialProperties: Property[];
  userId: string;
}

/**
 * Client-side container for managing the state of saved properties.
 */
export function SavedPropertiesContainer({ initialProperties, userId }: SavedPropertiesContainerProps) {
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const router = useRouter();

  const handleRemove = async (propertyId: string) => {
    const originalProperties = [...properties];
    
    // Optimistic UI update
    setProperties(properties.filter(p => p.id !== propertyId));

    const error = await removeFavorite(userId, propertyId);
    if (error) {
      console.error('Failed to remove favorite:', error);
      // Revert on error
      setProperties(originalProperties);
      alert('Failed to remove from favorites. Please try again.');
    } else {
      router.refresh();
    }
  };

  return (
    <SavedPropertiesGrid properties={properties} onRemove={handleRemove} />
  );
}
