import { type LibraryCard as LibraryCardType } from "@shared/schema";
import { CreditCard } from "lucide-react";

interface LibraryCardProps {
  card: LibraryCardType;
  isActive?: boolean;
  onClick?: () => void;
}

export function LibraryCard({ card, isActive = false, onClick }: LibraryCardProps) {
  return (
    <div
      onClick={onClick}
      data-testid={`card-library-${card.id}`}
      className={`
        relative rounded-2xl p-6 cursor-pointer transition-all duration-300 min-h-[200px]
        ${isActive ? 'scale-105 shadow-2xl' : 'opacity-60 scale-95'}
      `}
      style={{ backgroundColor: card.backgroundColor }}
    >
      <div className="flex items-start justify-between mb-8">
        <CreditCard className="h-10 w-10 text-white/90" />
        {card.holderName && (
          <span className="text-sm font-medium text-white/90" data-testid="text-holder-name">
            {card.holderName}
          </span>
        )}
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-white" data-testid="text-library-name">
          {card.libraryName}
        </h3>
        <p className="font-mono text-lg text-white/90" data-testid="text-card-number">
          {card.cardNumber}
        </p>
      </div>

      <div className="absolute bottom-4 right-6">
        <span className="text-xs text-white/60">Tap to view barcode</span>
      </div>
    </div>
  );
}
