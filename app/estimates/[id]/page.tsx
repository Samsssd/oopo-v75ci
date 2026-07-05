import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { TABLES, UsersRow, EstimatesRow, EstimateItemsRow } from "@/lib/supabase/tables";
import { PrintButton } from "@/components/PrintButton";

type PageProps = {
  params: Promise<{ id: string }>;
};

const fmt = (n: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(n);

export default async function EstimatePage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/auth");

  const [profileRes, estimateRes, itemsRes] = await Promise.all([
    supabase.from(TABLES.users).select("*").eq("id", user.id).maybeSingle(),
    supabase.from(TABLES.estimates).select("*").eq("id", id).eq("user_id", user.id).single(),
    supabase
      .from(TABLES.estimate_items)
      .select("*")
      .eq("estimate_id", id)
      .eq("user_id", user.id)
      .order("created_at", { ascending: true }),
  ]);

  const profile = profileRes.data;
  const estimate = estimateRes.data;
  const items = itemsRes.data ?? [];

  if (!estimate) notFound();

  const tva = Math.round((estimate.total_ttc - estimate.total_ht) * 100) / 100;
  const date = new Date(estimate.date);
  const dateStr = Number.isNaN(date.getTime())
    ? estimate.date
    : date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

  return (
    <main className="min-h-screen bg-[var(--color-ink)] py-[var(--space-xl)] print:bg-[var(--color-text)] print:py-0">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @page { size: A4; margin: 0; }
            @media print {
              body { background: var(--color-text) !important; }
              .a4-sheet { color: var(--color-ink) !important; }
              .print-hidden { display: none !important; }
              .print-break { break-inside: avoid; }
            }
          `,
        }}
      />

      <div className="print-hidden mx-auto max-w-[210mm] px-[var(--space-md)]">
        <div className="mb-[var(--space-md)] flex items-center justify-between">
          <Link
            href="/dashboard"
            className="text-sm text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-copper)]"
          >
            ← Retour au tableau de bord
          </Link>
          <PrintButton />
        </div>
      </div>

      <div className="a4-sheet mx-auto w-[210mm] min-h-[297mm] rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-elevated)] p-[12mm] shadow-[var(--shadow-card)] print:bg-[var(--color-text)] print:shadow-none print:rounded-none print:border-[var(--color-ink)]">
        <header className="mb-[var(--space-xl)] flex items-start justify-between print-break">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-text)]">DEVIS</h1>
            <p className="mt-1 text-sm text-[var(--color-text-dim)]">N° {estimate.id.slice(0, 8)}</p>
          </div>
          <div className="text-right">
            <p className="font-medium text-[var(--color-text)]">
              {profile?.full_name ?? "Électricien"}
            </p>
            <p className="text-sm text-[var(--color-text-muted)]">{profile?.email ?? user.email}</p>
          </div>
        </header>

        <section className="mb-[var(--space-xl)] grid grid-cols-2 gap-[var(--space-md)] print-break">
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-2)] p-[var(--space-md)] print:bg-transparent print:border-[var(--color-ink)]">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-dim)]">
              Client
            </p>
            <p className="mt-1 text-lg font-medium text-[var(--color-text)]">{estimate.client_name}</p>
          </div>
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-2)] p-[var(--space-md)] print:bg-transparent print:border-[var(--color-ink)]">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-dim)]">
              Date
            </p>
            <p className="mt-1 text-lg font-medium text-[var(--color-text)]">{dateStr}</p>
          </div>
        </section>

        <section className="mb-[var(--space-xl)]">
          <h2 className="mb-[var(--space-md)] text-sm font-medium uppercase tracking-wider text-[var(--color-text-dim)]">
            Détail des prestations
          </h2>
          <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] print:border-[var(--color-ink)]">
            <table className="w-full border-collapse text-sm">
              <thead className="bg-[var(--color-surface-2)] print:bg-transparent">
                <tr>
                  <th className="px-[var(--space-md)] py-[var(--space-sm)] text-left font-medium text-[var(--color-text-muted)]">
                    Prestation
                  </th>
                  <th className="px-[var(--space-md)] py-[var(--space-sm)] text-right font-medium text-[var(--color-text-muted)]">
                    Qté
                  </th>
                  <th className="px-[var(--space-md)] py-[var(--space-sm)] text-right font-medium text-[var(--color-text-muted)]">
                    Prix unit. HT
                  </th>
                  <th className="px-[var(--space-md)] py-[var(--space-sm)] text-right font-medium text-[var(--color-text-muted)]">
                    Total HT
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((item: EstimateItemsRow) => (
                  <tr
                    key={item.id}
                    className="border-t border-[var(--color-border)] print-break print:border-[var(--color-ink)]"
                  >
                    <td className="px-[var(--space-md)] py-[var(--space-sm)] text-[var(--color-text)]">
                      {item.service_name}
                    </td>
                    <td className="px-[var(--space-md)] py-[var(--space-sm)] text-right text-[var(--color-text-muted)]">
                      {item.quantity}
                    </td>
                    <td className="px-[var(--space-md)] py-[var(--space-sm)] text-right text-[var(--color-text-muted)]">
                      {fmt(item.unit_price)}
                    </td>
                    <td className="px-[var(--space-md)] py-[var(--space-sm)] text-right font-medium text-[var(--color-text)]">
                      {fmt(item.total_ht)}
                    </td>
                  </tr>
                ))}
                {items.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-[var(--space-md)] py-[var(--space-lg)] text-center text-[var(--color-text-dim)]"
                    >
                      Aucune prestation renseignée.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {estimate.notes ? (
          <section className="mb-[var(--space-xl)] print-break">
            <h2 className="mb-[var(--space-sm)] text-sm font-medium uppercase tracking-wider text-[var(--color-text-dim)]">
              Notes
            </h2>
            <p className="whitespace-pre-wrap text-[var(--color-text-muted)]">{estimate.notes}</p>
          </section>
        ) : null}

        <section className="ml-auto w-full max-w-xs print-break">
          <div className="space-y-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-2)] p-[var(--space-md)] print:bg-transparent print:border-[var(--color-ink)]">
            <div className="flex justify-between text-sm text-[var(--color-text-muted)]">
              <span>Total HT</span>
              <span className="font-medium text-[var(--color-text)]">{fmt(estimate.total_ht)}</span>
            </div>
            <div className="flex justify-between text-sm text-[var(--color-text-muted)]">
              <span>TVA (20%)</span>
              <span className="font-medium text-[var(--color-text)]">{fmt(tva)}</span>
            </div>
            <div className="flex justify-between border-t border-[var(--color-border)] pt-2 text-base font-semibold text-[var(--color-copper)] print:border-[var(--color-ink)]">
              <span>Total TTC</span>
              <span>{fmt(estimate.total_ttc)}</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
