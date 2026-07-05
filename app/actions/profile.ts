"use server";

import { createClient } from "@/lib/supabase/server";
import { TABLES } from "@/lib/supabase/tables";
import { userSchema, type UserInput } from "@/lib/schemas/user";
import { revalidatePath } from "next/cache";

export async function update(
  prevState: { error?: string } | null,
  formData: FormData
): Promise<{ error?: string }> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Non authentifié" };
  }

  const raw: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    raw[key] = value.toString();
  }

  const parsed = userSchema.safeParse(raw);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return { error: firstIssue.message };
  }

  const updates: Partial<UserInput> = parsed.data;

  const { error } = await supabase
    .from(TABLES.users)
    .update(updates)
    .eq("id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/settings");
  return { error: undefined };
}
