'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { addFavorite, removeFavorite } from '@/lib/user-actions';
import { cn } from '@/lib/utils';
import { useTabSync } from '@/hooks/use-tab-sync';

interface FavoriteButtonProps {
  propertyId: string;
  initialIsFavorite?: boolean;
  userId?: string;
  variant?: 'ghost' | 'secondary' | 'outline';
  className?: string;
}

export function FavoriteButton({ 
  propertyId, 
  initialIsFavorite = false, 
  userId,
  variant = 'ghost',
  className
}: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite);
  const [isLoading, setIsLoading] = useState(false);

  const { sendMessage } = useTabSync((type, payload) => {
    if (type === 'favorites_updated' && payload?.id === propertyId) {
      setIsFavorite(payload.isFavorite);
    }
  });

  const toggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!userId) {
      alert('Please log in to save properties.');
      return;
    }

    setIsLoading(true);
    try {
      const newValue = !isFavorite;
      if (isFavorite) {
        await removeFavorite(userId, propertyId);
      } else {
        await addFavorite(userId, propertyId);
      }
      setIsFavorite(newValue);
      sendMessage('favorites_updated', { id: propertyId, isFavorite: newValue });
    } catch (error) {
      console.error('Error toggling favorite:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant={variant}
      disabled={isLoading}
      onClick={toggleFavorite}
      aria-label={isFavorite ? "Remove from favorites" : "Save to favorites"}
      aria-pressed={isFavorite}
      className={cn("flex-1 flex gap-2", className)}
    >
      <Heart 
        className={cn(
          "h-5 w-5", 
          isFavorite ? "fill-primary text-primary" : "text-muted-foreground"
        )} 
      />
      {isFavorite ? 'Saved' : 'Save'}
    </Button>
  );
}
