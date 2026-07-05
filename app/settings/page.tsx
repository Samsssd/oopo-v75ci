import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TABLES } from "@/lib/supabase/tables";
import { UserOutput } from "@/lib/schemas/user";
import { SettingsForm } from "@/components/settings-form";

export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const { data } = await supabase
    .from(TABLES.users)
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  const profile = (data ?? undefined) as UserOutput | undefined;

  return (
    <main className="min-h-screen bg-[var(--color-ink)] px-[var(--space-md)] py-[var(--space-2xl)] text-[var(--color-text)]">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-[var(--space-xs)] text-3xl font-semibold tracking-tight">
          Paramètres
        </h1>
        <p className="mb-[var(--space-xl)] text-[var(--color-text-muted)]">
          Modifiez les informations de votre entreprise.
        </p>
        <SettingsForm profile={profile} />
      </div>
    </main>
  );
}
