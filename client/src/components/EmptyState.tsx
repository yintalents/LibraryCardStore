import { Wallet } from "lucide-react";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl opacity-50" />
        <div className="relative p-6 rounded-3xl bg-muted/50">
          <Wallet className="h-24 w-24 text-muted-foreground" strokeWidth={1.5} />
        </div>
      </div>
      <h2 className="text-3xl font-semibold mb-3 tracking-tight" data-testid="text-empty-title">
        Your Wallet is Empty
      </h2>
      <p className="text-muted-foreground text-center max-w-md text-lg" data-testid="text-empty-description">
        Add your first library card to get started. All your cards will be stored securely on your device.
      </p>
    </div>
  );
}
