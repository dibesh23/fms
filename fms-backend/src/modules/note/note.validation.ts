import { z } from "zod";

export const createNoteSchema = z.object({
  title: z.string().min(1).max(255),
  description: z.string().min(1),
  colorLabel: z.string().optional(),
  isPinned: z.boolean().optional(),
  isArchived: z.boolean().optional(),
});

export const updateNoteSchema = createNoteSchema.partial();
