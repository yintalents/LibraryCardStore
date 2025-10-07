import { LibraryCard } from '../LibraryCard';

export default function LibraryCardExample() {
  const sampleCard = {
    id: '1',
    libraryName: 'City Public Library',
    cardNumber: '123456789',
    holderName: 'John Doe',
    barcodeFormat: 'CODE128' as const,
    backgroundColor: '#007AFF',
    createdAt: new Date().toISOString(),
  };

  return <LibraryCard card={sampleCard} isExpanded={true} />;
}
