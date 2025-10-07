import { type LibraryCard as LibraryCardType } from "@shared/schema";
import { CreditCard } from "lucide-react";
import Barcode from "react-barcode";

interface LibraryCardProps {
  card: LibraryCardType;
  isExpanded?: boolean;
  onClick?: () => void;
}

export function LibraryCard({ card, isExpanded = false, onClick }: LibraryCardProps) {
  return (
    <div
      onClick={onClick}
      data-testid={`card-library-${card.id}`}
      className={`
        relative rounded-3xl p-6 cursor-pointer transition-all duration-500 ease-out
        shadow-xl overflow-hidden
      `}
      style={{ 
        backgroundColor: card.backgroundColor,
        minHeight: isExpanded ? '380px' : '120px',
      }}
    >
      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/20 backdrop-blur-md">
              <CreditCard className="h-6 w-6 text-white" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white tracking-tight" data-testid="text-library-name">
                {card.libraryName}
              </h3>
              {card.holderName && !isExpanded && (
                <p className="text-sm text-white/80" data-testid="text-holder-name">
                  {card.holderName}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Expanded Content */}
        {isExpanded && (
          <div className="mt-6 space-y-6">
            {card.holderName && (
              <p className="text-sm text-white/90" data-testid="text-holder-name">
                {card.holderName}
              </p>
            )}
            
            {/* Barcode */}
            <div className="bg-white rounded-2xl p-4 flex flex-col items-center justify-center">
              <Barcode 
                value={card.cardNumber}
                format={card.barcodeFormat}
                width={2}
                height={60}
                displayValue={true}
                margin={0}
                data-testid="barcode-display"
              />
            </div>

            {/* Footer Info */}
            <div className="flex items-center justify-between pt-2">
              <div>
                <p className="text-xs text-white/70">Card Number</p>
                <p className="font-mono text-sm text-white/95">{card.cardNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/70">Format</p>
                <p className="text-sm text-white/95">{card.barcodeFormat}</p>
              </div>
            </div>
          </div>
        )}

        {/* Collapsed hint */}
        {!isExpanded && (
          <div className="absolute bottom-4 right-6">
            <span className="text-xs text-white/60">Tap to expand</span>
          </div>
        )}
      </div>
    </div>
  );
}
