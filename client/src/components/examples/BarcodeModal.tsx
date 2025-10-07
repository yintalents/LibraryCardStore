import { BarcodeModal } from '../BarcodeModal';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function BarcodeModalExample() {
  const [isOpen, setIsOpen] = useState(true);

  const sampleCard = {
    id: '1',
    libraryName: 'City Public Library',
    cardNumber: '123456789',
    holderName: 'John Doe',
    barcodeFormat: 'CODE128' as const,
    backgroundColor: '#007AFF',
    createdAt: new Date().toISOString(),
  };

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Show Barcode</Button>
      <BarcodeModal 
        card={sampleCard} 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
      />
    </div>
  );
}
