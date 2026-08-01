import { z } from "zod";

export const categorySchema = z.object({
  name: z
    .string()
    .min(3, "Le nom est obligatoire"),

  description: z
    .string()
    .min(5, "La description est obligatoire"),
});

export type CategoryInput = z.infer<typeof categorySchema>;