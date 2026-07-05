import { z } from "zod"

/**
 * Zod schema for an estimate item line.
 * Validates user-provided fields and computes total_ht = quantity * unit_price.
 * The transform removes `total_ht` from the input and adds it as a computed field.
 */
export const estimateItemSchema = z.object({
  quantity: z
    .number()
    .positive("La quantité doit être supérieure à 0"),
  unit_price: z
    .number()
    .nonnegative("Le prix unitaire doit être positif ou nul"),
  service_name: z
    .string()
    .min(1, "Le nom de la prestation est requis"),
  service_id: z
    .string()
    .uuid("Service invalide")
    .nullable()
    .optional(),
}).transform(({ quantity, unit_price, service_name, service_id }) => ({
  quantity,
  unit_price,
  service_name,
  service_id: service_id ?? null,
  total_ht: Math.round(quantity * unit_price * 100) / 100,
}))

/** Type of the raw input before transformation */
export type EstimateItemInput = z.input<typeof estimateItemSchema>

/** Type of the output after transformation (includes computed total_ht) */
export type EstimateItemOutput = z.output<typeof estimateItemSchema>
