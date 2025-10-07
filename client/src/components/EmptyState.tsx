import { CreditCard } from "lucide-react";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6">
      <div className="relative mb-6">
        <div className="p-8 rounded-full bg-card/50">
          <CreditCard className="h-20 w-20 text-foreground/30" strokeWidth={1.5} />
        </div>
      </div>
      <h2 className="text-2xl font-bold mb-2 tracking-tight text-foreground" data-testid="text-empty-title">
        No Cards Yet
      </h2>
      <p className="text-foreground/50 text-center max-w-sm" data-testid="text-empty-description">
        Add your first library card to start building your digital wallet.
      </p>
    </div>
  );
}
