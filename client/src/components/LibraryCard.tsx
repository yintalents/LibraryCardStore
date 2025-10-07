import { type LibraryCard as LibraryCardType } from "@shared/schema";
import { CreditCard } from "lucide-react";

interface LibraryCardProps {
  card: LibraryCardType;
  isActive?: boolean;
  onClick?: () => void;
  offset?: number;
}

export function LibraryCard({ card, isActive = false, onClick, offset = 0 }: LibraryCardProps) {
  return (
    <div
      onClick={onClick}
      data-testid={`card-library-${card.id}`}
      className={`
        relative rounded-3xl p-8 cursor-pointer transition-all duration-500 ease-out
        ${isActive ? 'shadow-2xl' : 'shadow-lg'}
      `}
      style={{ 
        backgroundColor: card.backgroundColor,
        minHeight: '220px',
        transform: `
          translateY(${offset * 12}px) 
          scale(${isActive ? 1 : 0.92 - Math.abs(offset) * 0.02})
          rotateX(${offset * 2}deg)
        `,
        opacity: isActive ? 1 : 0.5 - Math.abs(offset) * 0.1,
        zIndex: 100 - Math.abs(offset),
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
    >
      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 rounded-3xl bg-white/10 backdrop-blur-sm" />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-12">
          <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-md">
            <CreditCard className="h-7 w-7 text-white" strokeWidth={1.5} />
          </div>
          {card.holderName && (
            <span className="text-sm font-medium text-white/95 tracking-wide" data-testid="text-holder-name">
              {card.holderName}
            </span>
          )}
        </div>

        <div className="space-y-3">
          <h3 className="text-2xl font-semibold text-white tracking-tight" data-testid="text-library-name">
            {card.libraryName}
          </h3>
          <p className="font-mono text-xl text-white/95 tracking-wider" data-testid="text-card-number">
            {card.cardNumber}
          </p>
        </div>

        {isActive && (
          <div className="absolute bottom-6 right-8 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-white/60 animate-pulse" />
            <span className="text-xs text-white/80 tracking-wide">Tap to scan</span>
          </div>
        )}
      </div>
    </div>
  );
}
