import { type LibraryCard } from "@shared/schema";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Barcode from "react-barcode";

interface BarcodeModalProps {
  card: LibraryCard;
  isOpen: boolean;
  onClose: () => void;
}

export function BarcodeModal({ card, isOpen, onClose }: BarcodeModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
      onClick={onClose}
      data-testid="modal-barcode"
    >
      <div 
        className="bg-white rounded-2xl p-6 max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900" data-testid="text-modal-library-name">
              {card.libraryName}
            </h3>
            <p className="text-sm text-gray-600 mt-1" data-testid="text-modal-holder-name">
              {card.holderName}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            data-testid="button-close-modal"
          >
            <X className="h-5 w-5 text-gray-900" />
          </Button>
        </div>

        <div className="bg-white flex items-center justify-center py-8">
          <Barcode 
            value={card.cardNumber}
            format={card.barcodeFormat}
            width={2}
            height={100}
            displayValue={true}
            data-testid="barcode-display"
          />
        </div>

        <p className="text-center text-sm text-gray-500 mt-4">
          Tap outside to close
        </p>
      </div>
    </div>
  );
}
