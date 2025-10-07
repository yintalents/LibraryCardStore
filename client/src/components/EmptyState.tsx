import { CreditCard } from "lucide-react";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <div className="text-muted-foreground mb-6">
        <CreditCard className="h-32 w-32" strokeWidth={1} />
      </div>
      <h2 className="text-2xl font-semibold mb-2" data-testid="text-empty-title">
        No Library Cards Yet
      </h2>
      <p className="text-muted-foreground text-center max-w-sm" data-testid="text-empty-description">
        Add your first library card to get started. Tap the + button below to begin.
      </p>
    </div>
  );
}
