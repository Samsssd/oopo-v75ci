"use server";

import { createClient } from "@/lib/supabase/server";
import { TABLES, type ServicesRow } from "@/lib/supabase/tables";
import { serviceSchema } from "@/lib/schemas/service";
import { revalidatePath } from "next/cache";

type ServiceActionResult =
  | { data: ServicesRow; error: null }
  | { data: null; error: string };

type ServiceDeleteResult =
  | { data: { id: string }; error: null }
  | { data: null; error: string };

export async function create(
  _prevState: ServiceActionResult | null,
  formData: FormData
): Promise<ServiceActionResult> {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return { data: null, error: "Authentification requise." };
  }

  const raw = {
    name: formData.get("name") as string,
    unit_price: formData.get("unit_price") as string,
    description: formData.get("description") as string | null,
  };

  const parsed = serviceSchema.safeParse(raw);
  if (!parsed.success) {
    const messages = parsed.error.issues.map((i) => i.message).join(", ");
    return { data: null, error: messages };
  }

  const { name, unit_price, description } = parsed.data;

  const { data, error } = await supabase
    .from(TABLES.services)
    .insert({
      user_id: user.id,
      name,
      unit_price,
      description: description ?? null,
    })
    .select()
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  revalidatePath("/services");
  return { data, error: null };
}

export async function update(
  _prevState: ServiceActionResult | null,
  formData: FormData
): Promise<ServiceActionResult> {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return { data: null, error: "Authentification requise." };
  }

  const id = formData.get("id") as string;
  if (!id) {
    return { data: null, error: "ID du service manquant." };
  }

  const raw = {
    name: formData.get("name") as string,
    unit_price: formData.get("unit_price") as string,
    description: formData.get("description") as string | null,
  };

  const parsed = serviceSchema.safeParse(raw);
  if (!parsed.success) {
    const messages = parsed.error.issues.map((i) => i.message).join(", ");
    return { data: null, error: messages };
  }

  const { name, unit_price, description } = parsed.data;

  const { data, error } = await supabase
    .from(TABLES.services)
    .update({
      name,
      unit_price,
      description: description ?? null,
    })
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  revalidatePath("/services");
  return { data, error: null };
}

export async function deleteService(
  _prevState: ServiceDeleteResult | null,
  formData: FormData
): Promise<ServiceDeleteResult> {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return { data: null, error: "Authentification requise." };
  }

  const id = formData.get("id") as string;
  if (!id) {
    return { data: null, error: "ID du service manquant." };
  }

  const { error } = await supabase
    .from(TABLES.services)
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    return { data: null, error: error.message };
  }

  revalidatePath("/services");
  return { data: { id }, error: null };
}
