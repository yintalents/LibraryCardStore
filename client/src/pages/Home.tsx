import { useState, useEffect } from "react";
import { Plus, ChevronLeft, ChevronRight, Trash2, Wallet } from "lucide-react";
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
    <div className="min-h-screen bg-background flex flex-col overflow-hidden">
      <header className="border-b px-6 py-4 flex items-center justify-between backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-primary/10">
            <Wallet className="h-5 w-5 text-primary" />
          </div>
          <h1 className="text-xl font-semibold tracking-tight" data-testid="text-app-title">Library Wallet</h1>
        </div>
        <ThemeToggle />
      </header>

      <main className="flex-1 flex flex-col relative">
        {cards.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
            {/* Card Stack Container with 3D perspective */}
            <div className="relative w-full max-w-md mb-12" style={{ perspective: '1000px' }}>
              <div className="relative" style={{ minHeight: '280px' }}>
                {cards.map((card, index) => {
                  const offset = index - activeIndex;
                  const isActive = index === activeIndex;
                  
                  return (
                    <div
                      key={card.id}
                      className="absolute inset-0 transition-all duration-500 ease-out"
                      style={{
                        pointerEvents: isActive ? 'auto' : 'none',
                      }}
                    >
                      <LibraryCard
                        card={card}
                        isActive={isActive}
                        offset={offset}
                        onClick={() => isActive && setShowBarcode(true)}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Navigation Controls */}
              {cards.length > 1 && (
                <div className="flex items-center justify-center gap-6 mt-16">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handlePrevious}
                    className="rounded-full h-11 w-11 hover-elevate"
                    data-testid="button-previous-card"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  
                  {/* Page Indicators */}
                  <div className="flex items-center gap-2">
                    {cards.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        className={`transition-all duration-300 rounded-full ${
                          index === activeIndex 
                            ? 'h-2 w-8 bg-primary' 
                            : 'h-2 w-2 bg-muted hover-elevate'
                        }`}
                        data-testid={`indicator-${index}`}
                      />
                    ))}
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleNext}
                    className="rounded-full h-11 w-11 hover-elevate"
                    data-testid="button-next-card"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                </div>
              )}
            </div>

            {/* Delete Card Button */}
            {cards.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDeleteCard}
                className="text-destructive hover:text-destructive hover-elevate"
                data-testid="button-delete-card"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Card
              </Button>
            )}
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
