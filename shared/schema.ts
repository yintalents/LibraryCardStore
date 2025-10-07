import { z } from "zod";

export const libraryCardSchema = z.object({
  id: z.string(),
  libraryName: z.string().min(1, "Library name is required"),
  cardNumber: z.string().min(1, "Card number is required"),
  holderName: z.string().optional(),
  barcodeFormat: z.enum(["CODE128", "CODE39", "EAN13"]).default("CODE128"),
  backgroundColor: z.string().default("#007AFF"),
  createdAt: z.string(),
});

export const insertLibraryCardSchema = libraryCardSchema.omit({
  id: true,
  createdAt: true,
});

export type LibraryCard = z.infer<typeof libraryCardSchema>;
export type InsertLibraryCard = z.infer<typeof insertLibraryCardSchema>;
