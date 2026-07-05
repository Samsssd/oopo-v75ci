"use server";

import { createClient } from "@/lib/supabase/server";
import { TABLES } from "@/lib/supabase/tables";
import { estimateCreateSchema, type EstimateCreateInput } from "@/lib/schemas/estimate";
import { revalidatePath } from "next/cache";
import { z } from "zod";

export async function createEstimate(
  prevState: { error?: string; id?: string } | null,
  formData: FormData
): Promise<{ error?: string; id?: string }> {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return { error: "Non authentifié." };
  }

  const rawItems = formData.get("items");
  let items: EstimateCreateInput["items"];
  try {
    items = rawItems ? JSON.parse(rawItems as string) : [];
  } catch {
    return { error: "Format des lignes invalide." };
  }

  const input = {
    client_name: formData.get("client_name") as string | null,
    date: formData.get("date") as string,
    notes: formData.get("notes") as string | null,
    items,
  };

  const parsed = estimateCreateSchema.safeParse(input);
  if (!parsed.success) {
    const messages = parsed.error.issues.map((i: z.ZodIssue) => i.message);
    return { error: messages.join("; ") };
  }

  const { client_name, date, notes, items: validatedItems } = parsed.data;

  // Compute totals
  const total_ht = validatedItems.reduce(
    (sum: number, item: { quantity: number; unit_price: number }) =>
      sum + item.quantity * item.unit_price,
    0
  );
  const total_ttc = Math.round(total_ht * 1.2 * 100) / 100;

  const now = new Date().toISOString();

  // Insert estimate
  const { data: estimate, error: estError } = await supabase
    .from(TABLES.estimates)
    .insert({
      user_id: user.id,
      client_name: client_name ?? null,
      date,
      notes: notes ?? null,
      total_ht,
      total_ttc,
      updated_at: now,
      created_at: now,
    })
    .select("id")
    .single();

  if (estError || !estimate) {
    return { error: "Erreur lors de la création du devis." };
  }

  const estimateId = estimate.id;

  // Insert items
  const itemsToInsert = validatedItems.map(
    (item: { quantity: number; unit_price: number; service_name: string; service_id?: string | null }) => ({
      user_id: user.id,
      estimate_id: estimateId,
      service_id: item.service_id ?? null,
      quantity: item.quantity,
      unit_price: item.unit_price,
      total_ht: Math.round(item.quantity * item.unit_price * 100) / 100,
      service_name: item.service_name,
      created_at: now,
    })
  );

  const { error: itemsError } = await supabase
    .from(TABLES.estimate_items)
    .insert(itemsToInsert);

  if (itemsError) {
    // Rollback: delete the estimate
    await supabase.from(TABLES.estimates).delete().eq("id", estimateId);
    return { error: "Erreur lors de l'ajout des lignes." };
  }

  revalidatePath("/dashboard");
  return { id: estimateId };
}

export async function deleteEstimate(
  prevState: { error?: string; id?: string } | null,
  formData: FormData
): Promise<{ error?: string; id?: string }> {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return { error: "Non authentifié." };
  }

  const estimateId = formData.get("id") as string;
  if (!estimateId) {
    return { error: "ID du devis manquant." };
  }

  // Verify ownership (RLS will enforce, but explicit check for safety)
  const { data: estimate, error: fetchError } = await supabase
    .from(TABLES.estimates)
    .select("id")
    .eq("id", estimateId)
    .eq("user_id", user.id)
    .single();

  if (fetchError || !estimate) {
    return { error: "Devis introuvable." };
  }

  // Delete items first (cascade should handle, but explicit for safety)
  const { error: itemsDeleteError } = await supabase
    .from(TABLES.estimate_items)
    .delete()
    .eq("estimate_id", estimateId);

  if (itemsDeleteError) {
    return { error: "Erreur lors de la suppression des lignes." };
  }

  const { error: estDeleteError } = await supabase
    .from(TABLES.estimates)
    .delete()
    .eq("id", estimateId);

  if (estDeleteError) {
    return { error: "Erreur lors de la suppression du devis." };
  }

  revalidatePath("/dashboard");
  return { id: estimateId };
}

export async function updateEstimate(
  prevState: { error?: string; id?: string } | null,
  formData: FormData
): Promise<{ error?: string; id?: string }> {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return { error: "Non authentifié." };
  }

  const estimateId = formData.get("id") as string;
  if (!estimateId) {
    return { error: "ID du devis manquant." };
  }

  // Verify ownership
  const { data: existing, error: fetchError } = await supabase
    .from(TABLES.estimates)
    .select("id")
    .eq("id", estimateId)
    .eq("user_id", user.id)
    .single();

  if (fetchError || !existing) {
    return { error: "Devis introuvable." };
  }

  const rawItems = formData.get("items");
  let items: EstimateCreateInput["items"] | null = null;
  if (rawItems) {
    try {
      items = JSON.parse(rawItems as string);
    } catch {
      return { error: "Format des lignes invalide." };
    }
  }

  const input = {
    client_name: formData.get("client_name") as string | null,
    date: formData.get("date") as string | null,
    notes: formData.get("notes") as string | null,
    items,
  };

  // Build update object with only provided fields
  const updateData: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (input.client_name !== null) updateData.client_name = input.client_name;
  if (input.date) updateData.date = input.date;
  if (input.notes !== null) updateData.notes = input.notes;

  // If items provided, recalc totals
  if (input.items && input.items.length > 0) {
    const total_ht = input.items.reduce(
      (sum: number, item: { quantity: number; unit_price: number }) =>
        sum + item.quantity * item.unit_price,
      0
    );
    const total_ttc = Math.round(total_ht * 1.2 * 100) / 100;
    updateData.total_ht = total_ht;
    updateData.total_ttc = total_ttc;
  }

  // Update estimate
  const { error: updateError } = await supabase
    .from(TABLES.estimates)
    .update(updateData)
    .eq("id", estimateId);

  if (updateError) {
    return { error: "Erreur lors de la mise à jour du devis." };
  }

  // If items provided, replace all items
  if (input.items) {
    // Delete old items
    const { error: deleteItemsError } = await supabase
      .from(TABLES.estimate_items)
      .delete()
      .eq("estimate_id", estimateId);

    if (deleteItemsError) {
      return { error: "Erreur lors du remplacement des lignes." };
    }

    const now = new Date().toISOString();
    const itemsToInsert = input.items.map(
      (item: { quantity: number; unit_price: number; service_name: string; service_id?: string | null }) => ({
        user_id: user.id,
        estimate_id: estimateId,
        service_id: item.service_id ?? null,
        quantity: item.quantity,
        unit_price: item.unit_price,
        total_ht: Math.round(item.quantity * item.unit_price * 100) / 100,
        service_name: item.service_name,
        created_at: now,
      })
    );

    const { error: insertItemsError } = await supabase
      .from(TABLES.estimate_items)
      .insert(itemsToInsert);

    if (insertItemsError) {
      return { error: "Erreur lors de l'insertion des nouvelles lignes." };
    }
  }

  revalidatePath("/dashboard");
  return { id: estimateId };
}
