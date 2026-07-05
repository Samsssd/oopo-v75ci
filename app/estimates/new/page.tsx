import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TABLES, ServicesRow } from "@/lib/supabase/tables";
import { EstimateCreateForm } from "@/components/EstimateCreateForm";

export default async function NewEstimatePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const { data: services, error } = await supabase
    .from(TABLES.services)
    .select("*")
    .eq("user_id", user.id)
    .order("name", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (
    <main className="min-h-screen bg-[var(--color-ink)] text-[var(--color-text)]">
      <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <div className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Créer un devis
          </h1>
          <p className="mt-2 text-[var(--color-text-muted)]">
            Sélectionnez vos prestations et renseignez les quantités. Le total est calculé automatiquement.
          </p>
        </div>
        <EstimateCreateForm services={services ?? []} />
      </div>
    </main>
  );
}
