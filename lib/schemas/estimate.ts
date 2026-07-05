import { z } from "zod";
import { estimateItemSchema } from "@/lib/schemas/estimate-item";

export const estimateCreateSchema = z.object({
  client_name: z.string().optional(),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "La date doit être au format AAAA-MM-JJ")
    .default(() => new Date().toISOString().split("T")[0]),
  notes: z.string().optional(),
  items: z.array(estimateItemSchema).min(1, "Au moins une ligne de prestation est requise"),
});

export type EstimateCreateInput = z.infer<typeof estimateCreateSchema>;
