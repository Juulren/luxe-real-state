'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface PropertyGalleryProps {
  images: string[];
  title: string;
}

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop';

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [errorImages, setErrorImages] = useState<Record<number, boolean>>({});

  const handleImageError = (index: number) => {
    setErrorImages(prev => ({ ...prev, [index]: true }));
  };

  if (!images || images.length === 0) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-muted flex items-center justify-center">
        <Image
          src={FALLBACK_IMAGE}
          alt="Property Placeholder"
          fill
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-muted border border-border/50">
        <Image
          src={errorImages[activeImageIndex] ? FALLBACK_IMAGE : images[activeImageIndex]}
          alt={`${title} - Image ${activeImageIndex + 1}`}
          fill
          priority
          className="object-cover transition-all duration-300"
          onError={() => handleImageError(activeImageIndex)}
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveImageIndex(index)}
              aria-label={`View image ${index + 1}`}
              className={cn(
                "relative aspect-square w-20 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all",
                activeImageIndex === index ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"
              )}
            >
              <Image
                src={errorImages[index] ? FALLBACK_IMAGE : image}
                alt={`Thumbnail ${index + 1}`}
                fill
                className="object-cover"
                onError={() => handleImageError(index)}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
