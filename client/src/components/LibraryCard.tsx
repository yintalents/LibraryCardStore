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
        relative rounded-[28px] p-5 cursor-pointer transition-all duration-500 ease-out
        shadow-lg overflow-hidden
      `}
      style={{ 
        backgroundColor: card.backgroundColor,
        minHeight: isExpanded ? '320px' : '100px',
      }}
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-black/20">
              <CreditCard className="h-5 w-5 text-white" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white" data-testid="text-library-name">
                {card.libraryName}
              </h3>
              {card.holderName && !isExpanded && (
                <p className="text-xs text-white/70 mt-0.5" data-testid="text-holder-name">
                  {card.holderName}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Expanded Content */}
        {isExpanded && (
          <div className="mt-5 space-y-4">
            {card.holderName && (
              <p className="text-sm text-white/80" data-testid="text-holder-name">
                {card.holderName}
              </p>
            )}
            
            {/* Barcode */}
            <div className="bg-white rounded-2xl p-3 flex flex-col items-center justify-center">
              <Barcode 
                value={card.cardNumber}
                format={card.barcodeFormat}
                width={1.8}
                height={50}
                displayValue={true}
                margin={0}
                fontSize={12}
                data-testid="barcode-display"
              />
            </div>

            {/* Footer Info */}
            <div className="flex items-center justify-between text-white/90 text-xs">
              <div>
                <span className="opacity-60">Available</span>
                <p className="font-semibold text-sm mt-0.5">Ready to scan</p>
              </div>
              <div className="text-right">
                <span className="opacity-60">Status</span>
                <p className="font-semibold text-sm mt-0.5">Active</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
