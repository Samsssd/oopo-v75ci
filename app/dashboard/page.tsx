import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { TABLES, EstimatesRow, UsersRow } from "@/lib/supabase/tables";
import { DashboardEstimatesList } from "@/components/dashboard-estimates-list";

export const metadata: Metadata = {
  title: "Tableau de bord — OOPO",
  description: "Gérez vos devis d'électricien",
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const [{ data: estimates, error: estimatesError }, { data: profile }] = await Promise.all([
    supabase
      .from(TABLES.estimates)
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .returns<EstimatesRow[]>(),
    supabase
      .from(TABLES.users)
      .select("full_name, email")
      .eq("id", user.id)
      .maybeSingle()
      .returns<Pick<UsersRow, "full_name" | "email">>(),
  ]);

  const displayName = profile?.full_name ?? profile?.email ?? "électricien";

  return (
    <main className="min-h-[calc(100vh-8rem)]">
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-[var(--space-md)] px-[var(--space-md)] py-[var(--space-xl)] sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-[var(--color-copper)]">
              Tableau de bord
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--color-text)]">
              Mes devis
            </h1>
            <p className="mt-1 text-[var(--color-text-muted)]">
              Bienvenue, {displayName}
            </p>
          </div>
          <Link
            href="/estimates/new"
            className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-copper)] px-[var(--space-md)] py-[var(--space-sm)] font-medium text-[var(--color-ink)] shadow-[var(--shadow-glow-copper)] transition hover:bg-[var(--color-copper-bright)] focus:outline-none focus:ring-2 focus:ring-[var(--color-copper)] focus:ring-offset-2 focus:ring-offset-[var(--color-ink)]"
          >
            <Plus size={18} />
            Nouveau devis
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-[var(--space-md)] py-[var(--space-xl)]">
        {estimatesError ? (
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-[var(--space-xl)] text-center">
            <p className="text-[var(--color-copper)]">
              Impossible de charger vos devis. Veuillez réessayer.
            </p>
          </div>
        ) : (
          <DashboardEstimatesList estimates={estimates ?? []} />
        )}
      </section>
    </main>
  );
}
