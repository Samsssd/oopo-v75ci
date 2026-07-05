"use client";

import { z } from "zod";

export const userSchema = z.object({
  company_name: z.string().min(1, "Le nom de l'entreprise est requis").max(255, "Le nom de l'entreprise ne doit pas dépasser 255 caractères").optional().nullable(),
  address: z.string().max(500, "L'adresse ne doit pas dépasser 500 caractères").optional().nullable(),
  phone: z.string().max(20, "Le numéro de téléphone ne doit pas dépasser 20 caractères").optional().nullable(),
  siret: z.string().length(14, "Le numéro SIRET doit comporter exactement 14 chiffres").regex(/^\d{14}$/, "Le numéro SIRET doit contenir uniquement des chiffres").optional().nullable(),
});

export type UserInput = z.infer<typeof userSchema>;
export type UserOutput = z.output<typeof userSchema>;
