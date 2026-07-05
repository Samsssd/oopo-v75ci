"use server";

import { createClient } from "@/lib/supabase/server";
import { TABLES } from "@/lib/supabase/tables";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  full_name: z.string().optional(),
});

type AuthOutput = { error: string | null };

export async function signIn(
  prevState: AuthOutput | null,
  formData: FormData
): Promise<AuthOutput> {
  const parsed = authSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    full_name: formData.get("full_name"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues.map((i) => i.message).join(", ") };
  }

  const supabase = await createClient();

  const { data: authData, error: signInError } =
    await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

  if (signInError) {
    return { error: signInError.message };
  }

  if (!authData.user) {
    return { error: "Utilisateur non trouvé" };
  }

  const { error: upsertError } = await supabase.from(TABLES.users).upsert(
    {
      id: authData.user.id,
      email: authData.user.email,
      full_name: parsed.data.full_name ?? authData.user.user_metadata?.full_name ?? null,
    },
    { onConflict: "id" }
  );

  if (upsertError) {
    return { error: upsertError.message };
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function signUp(
  prevState: AuthOutput | null,
  formData: FormData
): Promise<AuthOutput> {
  const parsed = authSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    full_name: formData.get("full_name"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues.map((i) => i.message).join(", ") };
  }

  const supabase = await createClient();

  const { data: authData, error: signUpError } =
    await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        data: {
          full_name: parsed.data.full_name ?? null,
        },
      },
    });

  if (signUpError) {
    return { error: signUpError.message };
  }

  if (!authData.user) {
    return { error: "Erreur lors de la création du compte" };
  }

  const { error: upsertError } = await supabase.from(TABLES.users).upsert(
    {
      id: authData.user.id,
      email: authData.user.email,
      full_name: parsed.data.full_name ?? null,
    },
    { onConflict: "id" }
  );

  if (upsertError) {
    return { error: upsertError.message };
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function signOut(): Promise<AuthOutput> {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/", "layout");
  redirect("/auth");
}
