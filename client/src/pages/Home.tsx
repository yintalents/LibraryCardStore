import { useState, useEffect } from "react";
import { Plus, Trash2, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LibraryCard } from "@/components/LibraryCard";
import { AddCardDialog } from "@/components/AddCardDialog";
import { EmptyState } from "@/components/EmptyState";
import { ThemeToggle } from "@/components/ThemeToggle";
import { type LibraryCard as LibraryCardType, type InsertLibraryCard } from "@shared/schema";

export default function Home() {
  const [cards, setCards] = useState<LibraryCardType[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("libraryCards");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCards(parsed);
        if (parsed.length > 0) {
          setExpandedId(parsed[0].id);
        }
      } catch (e) {
        console.error("Failed to load cards:", e);
      }
    }
  }, []);

  const saveCards = (newCards: LibraryCardType[]) => {
    setCards(newCards);
    localStorage.setItem("libraryCards", JSON.stringify(newCards));
  };

  const handleAddCard = (insertCard: InsertLibraryCard) => {
    const newCard: LibraryCardType = {
      ...insertCard,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    const newCards = [...cards, newCard];
    saveCards(newCards);
    setExpandedId(newCard.id);
  };

  const handleDeleteCard = (cardId: string) => {
    const newCards = cards.filter((card) => card.id !== cardId);
    saveCards(newCards);
    if (expandedId === cardId && newCards.length > 0) {
      setExpandedId(newCards[0].id);
    } else if (newCards.length === 0) {
      setExpandedId(null);
    }
  };

  const handleCardClick = (cardId: string) => {
    setExpandedId(expandedId === cardId ? null : cardId);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="px-6 py-6 flex items-center justify-between sticky top-0 z-50 bg-background/95 backdrop-blur-md">
        <h1 className="text-4xl font-bold tracking-tight text-foreground" data-testid="text-app-title">
          Wallet
        </h1>
        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 overflow-auto pb-32 pt-2">
        {cards.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="px-5 space-y-3 max-w-md mx-auto">
            {cards.map((card) => {
              const isExpanded = expandedId === card.id;
              
              return (
                <div key={card.id} className="relative">
                  <LibraryCard
                    card={card}
                    isExpanded={isExpanded}
                    onClick={() => handleCardClick(card.id)}
                  />
                  
                  {isExpanded && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteCard(card.id);
                      }}
                      className="absolute top-3 right-3 text-white/70 hover:text-white hover:bg-black/30 h-8 px-3 rounded-lg"
                      data-testid="button-delete-card"
                    >
                      <Trash2 className="h-3.5 w-3.5 mr-1.5" />
                      <span className="text-xs font-medium">Delete</span>
                    </Button>
                  )}
                </div>
              );
            })}

            {/* Add to Wallet Button */}
            <button
              onClick={() => setShowAddDialog(true)}
              className="w-full rounded-[28px] bg-card/50 backdrop-blur-sm border border-border/50 p-4 flex items-center justify-center gap-2 text-foreground/60 hover:bg-card/70 hover:text-foreground/80 transition-all active:scale-[0.98]"
              data-testid="button-add-wallet"
            >
              <Plus className="h-5 w-5" />
              <span className="font-semibold">Add to Wallet</span>
            </button>
          </div>
        )}
      </main>

      <AddCardDialog
        isOpen={showAddDialog}
        onClose={() => setShowAddDialog(false)}
        onSave={handleAddCard}
      />
    </div>
  );
}
