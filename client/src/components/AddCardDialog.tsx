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
  { name: "Blue", value: "#007AFF" },
  { name: "Purple", value: "#5856D6" },
  { name: "Green", value: "#34C759" },
  { name: "Orange", value: "#FF9500" },
  { name: "Red", value: "#FF3B30" },
  { name: "Teal", value: "#5AC8FA" },
];

export function AddCardDialog({ isOpen, onClose, onSave }: AddCardDialogProps) {
  const [formData, setFormData] = useState<InsertLibraryCard>({
    libraryName: "",
    cardNumber: "",
    holderName: "",
    barcodeFormat: "CODE128",
    backgroundColor: "#007AFF",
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
        backgroundColor: "#007AFF",
      });
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="dialog-add-card">
        <DialogHeader>
          <DialogTitle>Add Library Card</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="libraryName">Library Name</Label>
            <Input
              id="libraryName"
              value={formData.libraryName}
              onChange={(e) => setFormData({ ...formData, libraryName: e.target.value })}
              placeholder="City Public Library"
              required
              data-testid="input-library-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cardNumber">Card Number</Label>
            <Input
              id="cardNumber"
              value={formData.cardNumber}
              onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
              placeholder="123456789"
              required
              data-testid="input-card-number"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="holderName">Card Holder Name (Optional)</Label>
            <Input
              id="holderName"
              value={formData.holderName}
              onChange={(e) => setFormData({ ...formData, holderName: e.target.value })}
              placeholder="John Doe"
              data-testid="input-holder-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="barcodeFormat">Barcode Format</Label>
            <Select
              value={formData.barcodeFormat}
              onValueChange={(value: "CODE128" | "CODE39" | "EAN13") =>
                setFormData({ ...formData, barcodeFormat: value })
              }
            >
              <SelectTrigger id="barcodeFormat" data-testid="select-barcode-format">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="CODE128">CODE128</SelectItem>
                <SelectItem value="CODE39">CODE39</SelectItem>
                <SelectItem value="EAN13">EAN13</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Card Color</Label>
            <div className="flex gap-2">
              {cardColors.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, backgroundColor: color.value })}
                  className={`h-10 w-10 rounded-md transition-all ${
                    formData.backgroundColor === color.value
                      ? "ring-2 ring-ring ring-offset-2"
                      : ""
                  }`}
                  style={{ backgroundColor: color.value }}
                  data-testid={`button-color-${color.name.toLowerCase()}`}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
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
