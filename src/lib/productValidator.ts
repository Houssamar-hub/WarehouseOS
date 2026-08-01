import { z } from "zod";

export const productSchema = z.object({
  name: z
    .string()
    .min(3, "Le nom doit contenir au moins 3 caractères"),

  sku: z
    .string()
    .min(3, "Le SKU est obligatoire"),

  description: z
    .string()
    .min(5, "La description est obligatoire"),

  category: z.string().min(1, "La catégorie est obligatoire"),

  price: z
    .number({
      invalid_type_error: "Le prix doit être un nombre",
    })
    .positive("Le prix doit être positif"),

  quantity: z
    .number({
      invalid_type_error: "La quantité doit être un nombre",
    })
    .int()
    .min(0, "La quantité doit être positive ou nulle"),
});

export type ProductInput = z.infer<typeof productSchema>;