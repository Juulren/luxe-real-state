'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { InquiryModal } from '@/components/inquiry-modal';

interface PropertyActionsProps {
  propertyId: string;
  propertyTitle: string;
}

export function PropertyActions({ propertyId, propertyTitle }: PropertyActionsProps) {
  const [modalType, setModalType] = useState<'Inquiry' | 'Visit' | null>(null);

  const openModal = (type: 'Inquiry' | 'Visit') => setModalType(type);
  const closeModal = () => setModalType(null);

  return (
    <>
      <div className="flex flex-col gap-3 mt-2">
        <Button 
          size="lg" 
          className="w-full text-lg font-semibold py-6"
          onClick={() => openModal('Visit')}
        >
          Schedule a Visit
        </Button>
        <Button 
          size="lg" 
          variant="outline" 
          className="w-full text-lg font-semibold py-6"
          onClick={() => openModal('Inquiry')}
        >
          Contact Agent
        </Button>
      </div>

      <InquiryModal
        isOpen={modalType !== null}
        onClose={closeModal}
        propertyId={propertyId}
        propertyTitle={propertyTitle}
        type={modalType || 'Inquiry'}
      />
    </>
  );
}
