import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { type InsertLibraryCard } from "@shared/schema";

interface AddCardDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (card: InsertLibraryCard) => void;
}

const cardColors = [
  { name: "Cream", value: "#E8DCC8" },
  { name: "Orange", value: "#F5A962" },
  { name: "Mint", value: "#B8E0D2" },
  { name: "Blue", value: "#6FA8DC" },
  { name: "Purple", value: "#B4A7D6" },
  { name: "Coral", value: "#F4A5AE" },
  { name: "Sage", value: "#A8C5A0" },
  { name: "Peach", value: "#FFB997" },
];

export function AddCardDialog({ isOpen, onClose, onSave }: AddCardDialogProps) {
  const [formData, setFormData] = useState<InsertLibraryCard>({
    libraryName: "",
    cardNumber: "",
    holderName: "",
    barcodeFormat: "CODE128",
    backgroundColor: "#E8DCC8",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.libraryName && formData.cardNumber) {
      onSave(formData);
      setFormData({
        libraryName: "",
        cardNumber: "",
        holderName: "",
        barcodeFormat: "CODE128",
        backgroundColor: "#E8DCC8",
      });
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="dialog-add-card">
        <DialogHeader>
          <DialogTitle className="text-2xl">Add Library Card</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-2">
          <div className="space-y-2">
            <Label htmlFor="libraryName" className="text-sm font-medium">Library Name</Label>
            <Input
              id="libraryName"
              value={formData.libraryName}
              onChange={(e) => setFormData({ ...formData, libraryName: e.target.value })}
              placeholder="City Public Library"
              required
              className="h-11"
              data-testid="input-library-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cardNumber" className="text-sm font-medium">Card Number</Label>
            <Input
              id="cardNumber"
              value={formData.cardNumber}
              onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
              placeholder="123456789"
              required
              className="h-11 font-mono"
              data-testid="input-card-number"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="holderName" className="text-sm font-medium">Card Holder Name <span className="text-muted-foreground">(Optional)</span></Label>
            <Input
              id="holderName"
              value={formData.holderName}
              onChange={(e) => setFormData({ ...formData, holderName: e.target.value })}
              placeholder="John Doe"
              className="h-11"
              data-testid="input-holder-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="barcodeFormat" className="text-sm font-medium">Barcode Format</Label>
            <Select
              value={formData.barcodeFormat}
              onValueChange={(value: "CODE128" | "CODE39" | "EAN13") =>
                setFormData({ ...formData, barcodeFormat: value })
              }
            >
              <SelectTrigger id="barcodeFormat" className="h-11" data-testid="select-barcode-format">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="CODE128">CODE128</SelectItem>
                <SelectItem value="CODE39">CODE39</SelectItem>
                <SelectItem value="EAN13">EAN13</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium">Card Color</Label>
            <div className="grid grid-cols-8 gap-3">
              {cardColors.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, backgroundColor: color.value })}
                  className={`h-11 w-11 rounded-xl transition-all hover:scale-110 ${
                    formData.backgroundColor === color.value
                      ? "ring-2 ring-primary ring-offset-2"
                      : "ring-1 ring-border"
                  }`}
                  style={{ backgroundColor: color.value }}
                  data-testid={`button-color-${color.name.toLowerCase()}`}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 h-11"
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 h-11"
              data-testid="button-save-card"
            >
              Save Card
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
