'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { InquiryModal } from '@/components/inquiry-modal';
import Link from 'next/link';

interface PropertyActionsProps {
  propertyId: string;
  propertyTitle: string;
}

export function PropertyActions({ propertyId, propertyTitle }: PropertyActionsProps) {
  const [modalType, setModalType] = useState<'Inquiry' | null>(null);

  const openModal = (type: 'Inquiry') => setModalType(type);
  const closeModal = () => setModalType(null);

  return (
    <>
      <div className="flex flex-col gap-3 mt-2">
        <Button 
          asChild
          size="lg" 
          className="w-full text-lg font-bold py-7 rounded-2xl bg-mosque hover:bg-mosque/90 text-white shadow-lg shadow-mosque/20"
        >
          <Link href={`/properties/${propertyId}/schedule`}>
            Schedule a Visit
          </Link>
        </Button>
        <Button 
          size="lg" 
          variant="outline" 
          className="w-full text-lg font-bold py-7 rounded-2xl border-nordic-dark/10 text-nordic-dark hover:bg-nordic-dark/5"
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
        type="Inquiry"
      />
    </>
  );
}
