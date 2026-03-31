'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Share2, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ShareButtonProps {
  variant?: 'ghost' | 'secondary' | 'outline';
  className?: string;
}

export function ShareButton({ 
  variant = 'ghost',
  className
}: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  return (
    <Button
      variant={variant}
      onClick={handleShare}
      aria-label={copied ? "URL copied to clipboard" : "Share property listing"}
      className={cn("flex-1 flex gap-2", className)}
    >
      {copied ? (
        <>
          <Check className="h-5 w-5 text-green-500" />
          Copied!
        </>
      ) : (
        <>
          <Share2 className="h-5 w-5" />
          Share
        </>
      )}
    </Button>
  );
}
