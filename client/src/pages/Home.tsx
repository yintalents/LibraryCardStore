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
      <header className="border-b px-6 py-4 flex items-center justify-between backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-primary/10">
            <Wallet className="h-5 w-5 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight" data-testid="text-app-title">Wallet</h1>
        </div>
        <ThemeToggle />
      </header>

      <main className="flex-1 overflow-auto pb-24">
        {cards.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="px-6 py-6 space-y-4 max-w-md mx-auto">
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
                      className="absolute top-4 right-4 text-white/80 hover:text-white hover:bg-white/20"
                      data-testid="button-delete-card"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Floating Action Button */}
      <Button
        size="icon"
        className="fixed bottom-8 right-8 h-16 w-16 rounded-full shadow-2xl transition-transform hover:scale-105 active:scale-95"
        onClick={() => setShowAddDialog(true)}
        data-testid="button-add-card"
      >
        <Plus className="h-7 w-7" />
      </Button>

      <AddCardDialog
        isOpen={showAddDialog}
        onClose={() => setShowAddDialog(false)}
        onSave={handleAddCard}
      />
    </div>
  );
}
