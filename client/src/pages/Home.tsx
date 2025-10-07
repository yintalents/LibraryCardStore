import { useState, useEffect } from "react";
import { Plus, ChevronLeft, ChevronRight, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LibraryCard } from "@/components/LibraryCard";
import { BarcodeModal } from "@/components/BarcodeModal";
import { AddCardDialog } from "@/components/AddCardDialog";
import { EmptyState } from "@/components/EmptyState";
import { ThemeToggle } from "@/components/ThemeToggle";
import { type LibraryCard as LibraryCardType, type InsertLibraryCard } from "@shared/schema";

export default function Home() {
  const [cards, setCards] = useState<LibraryCardType[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showBarcode, setShowBarcode] = useState(false);
  const [showAddDialog, setShowAddDialog] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("libraryCards");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCards(parsed);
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
    setActiveIndex(newCards.length - 1);
  };

  const handleDeleteCard = () => {
    if (cards.length === 0) return;
    const newCards = cards.filter((_, i) => i !== activeIndex);
    saveCards(newCards);
    if (activeIndex >= newCards.length) {
      setActiveIndex(Math.max(0, newCards.length - 1));
    }
  };

  const handlePrevious = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : cards.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < cards.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-semibold" data-testid="text-app-title">Library Wallet</h1>
        <ThemeToggle />
      </header>

      <main className="flex-1 flex flex-col">
        {cards.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
            <div className="relative w-full max-w-md">
              <div className="flex flex-col items-center gap-4 mb-8">
                {cards.map((card, index) => {
                  const offset = index - activeIndex;
                  const isActive = index === activeIndex;
                  
                  return (
                    <div
                      key={card.id}
                      className="w-full transition-all duration-300"
                      style={{
                        transform: `translateY(${offset * 20}px) scale(${isActive ? 1 : 0.95})`,
                        zIndex: cards.length - Math.abs(offset),
                        position: index === activeIndex ? 'relative' : 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                      }}
                    >
                      <LibraryCard
                        card={card}
                        isActive={isActive}
                        onClick={() => isActive && setShowBarcode(true)}
                      />
                    </div>
                  );
                })}
              </div>

              {cards.length > 1 && (
                <div className="flex items-center justify-center gap-4 mt-8">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handlePrevious}
                    data-testid="button-previous-card"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <span className="text-sm text-muted-foreground" data-testid="text-card-position">
                    {activeIndex + 1} / {cards.length}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleNext}
                    data-testid="button-next-card"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                </div>
              )}
            </div>

            {cards.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleDeleteCard}
                className="mt-6"
                data-testid="button-delete-card"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete This Card
              </Button>
            )}
          </div>
        )}
      </main>

      <Button
        size="icon"
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg"
        onClick={() => setShowAddDialog(true)}
        data-testid="button-add-card"
      >
        <Plus className="h-6 w-6" />
      </Button>

      {cards[activeIndex] && (
        <BarcodeModal
          card={cards[activeIndex]}
          isOpen={showBarcode}
          onClose={() => setShowBarcode(false)}
        />
      )}

      <AddCardDialog
        isOpen={showAddDialog}
        onClose={() => setShowAddDialog(false)}
        onSave={handleAddCard}
      />
    </div>
  );
}
