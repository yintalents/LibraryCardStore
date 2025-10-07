import { AddCardDialog } from '../AddCardDialog';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function AddCardDialogExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Add Card</Button>
      <AddCardDialog 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
        onSave={(card) => console.log('Card saved:', card)} 
      />
    </div>
  );
}
