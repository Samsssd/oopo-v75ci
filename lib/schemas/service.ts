"use client";

import { z } from "zod";

export const serviceSchema = z.object({
  name: z
    .string({ message: "Le nom est requis" })
    .min(1, "Le nom ne peut pas être vide")
    .max(255, "Le nom ne peut pas dépasser 255 caractères"),
  unit_price: z
    .number({ message: "Le prix unitaire est requis" })
    .positive("Le prix unitaire doit être positif"),
  description: z.string().optional(),
});

export type ServiceInput = z.infer<typeof serviceSchema>;
export type ServiceOutput = z.infer<typeof serviceSchema>;
