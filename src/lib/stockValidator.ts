import { z } from "zod";

export const stockSchema = z.object({
  productId: z.string(),

  type: z.enum(["IN", "OUT"]),

  quantity: z
    .number({
      invalid_type_error: "La quantité doit être un nombre",
    })
    .int()
    .positive(),

  note: z.string().optional(),
});

export type StockInput = z.infer<typeof stockSchema>;