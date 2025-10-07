import { type LibraryCard } from "@shared/schema";
import { X, Maximize2 } from "lucide-react";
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
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-300"
      onClick={onClose}
      data-testid="modal-barcode"
    >
      <div 
        className="bg-white dark:bg-gray-950 rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-8">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white tracking-tight" data-testid="text-modal-library-name">
              {card.libraryName}
            </h3>
            {card.holderName && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2" data-testid="text-modal-holder-name">
                {card.holderName}
              </p>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="rounded-full -mr-2"
            data-testid="button-close-modal"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="bg-white rounded-2xl p-6 flex items-center justify-center border border-gray-200">
          <Barcode 
            value={card.cardNumber}
            format={card.barcodeFormat}
            width={2}
            height={80}
            displayValue={true}
            data-testid="barcode-display"
          />
        </div>

        <div className="flex items-center justify-center gap-2 mt-6 text-sm text-gray-500 dark:text-gray-400">
          <Maximize2 className="h-4 w-4" />
          <span>Position barcode near scanner</span>
        </div>
      </div>
    </div>
  );
}
