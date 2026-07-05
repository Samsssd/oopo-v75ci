"use client";

import { useActionState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, FileText, Loader2, Plus, Trash2 } from "lucide-react";
import { deleteEstimate } from "@/app/actions/estimates";
import { EstimatesRow } from "@/lib/supabase/tables";

type DashboardEstimatesListProps = {
  estimates: EstimatesRow[];
};

function DeleteEstimateForm({ estimateId }: { estimateId: string }) {
  const [state, formAction, pending] = useActionState(deleteEstimate, null);

  return (
    <form action={formAction} className="relative">
      <input type="hidden" name="id" value={estimateId} />
      <button
        type="submit"
        disabled={pending}
        aria-label="Supprimer le devis"
        className="rounded-[var(--radius-md)] p-2 text-[var(--color-text-dim)] transition hover:bg-[var(--color-surface-2)] hover:text-[var(--color-copper)] disabled:opacity-50"
      >
        {pending ? (
          <Loader2 size={18} className="animate-spin text-[var(--color-copper)]" />
        ) : (
          <Trash2 size={18} />
        )}
      </button>
      {state?.error ? (
        <p className="absolute right-0 top-full mt-1 w-max max-w-[12rem] text-xs text-[var(--color-copper)]">
          {state.error}
        </p>
      ) : null}
    </form>
  );
}

export function DashboardEstimatesList({ estimates }: DashboardEstimatesListProps) {
  if (estimates.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center gap-[var(--space-md)] rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-bright)] bg-[var(--color-surface)] p-[var(--space-2xl)] text-center"
      >
        <div className="rounded-full bg-[var(--color-surface-2)] p-[var(--space-md)]">
          <FileText size={32} className="text-[var(--color-text-dim)]" />
        </div>
        <div>
          <h2 className="text-lg font-medium text-[var(--color-text)]">
            Aucun devis
          </h2>
          <p className="text-[var(--color-text-muted)]">
            Créez votre premier devis pour démarrer.
          </p>
        </div>
        <Link
          href="/estimates/new"
          className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-copper)] px-[var(--space-md)] py-[var(--space-sm)] font-medium text-[var(--color-ink)] transition hover:bg-[var(--color-copper-bright)]"
        >
          <Plus size={18} />
          Créer un devis
        </Link>
      </motion.div>
    );
  }

  return (
    <ul className="grid gap-[var(--space-md)]">
      <AnimatePresence mode="popLayout">
        {estimates.map((estimate: EstimatesRow, index: number) => {
          const dateLabel = estimate.date
            ? new Date(estimate.date).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })
            : "Date non renseignée";

          const totalTtc = Number(estimate.total_ttc ?? 0).toFixed(2);

          return (
            <motion.li
              key={estimate.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -40, scale: 0.96 }}
              transition={{ duration: 0.2, delay: index * 0.04 }}
              className="group flex items-stretch overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition hover:border-[var(--color-border-bright)]"
            >
              <Link
                href={`/estimates/${estimate.id}`}
                className="flex flex-1 items-center justify-between gap-[var(--space-md)] p-[var(--space-lg)]"
              >
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="truncate text-lg font-medium text-[var(--color-text)]">
                    {estimate.client_name || "Client non renseigné"}
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {dateLabel}
                  </p>
                </div>
                <div className="flex items-center gap-[var(--space-lg)]">
                  <div className="text-right">
                    <p className="text-lg font-semibold text-[var(--color-copper)]">
                      {totalTtc} €
                    </p>
                    <p className="text-xs text-[var(--color-text-dim)]">TTC</p>
                  </div>
                  <ArrowRight
                    size={20}
                    className="text-[var(--color-text-dim)] transition group-hover:text-[var(--color-copper)] group-hover:translate-x-1"
                  />
                </div>
              </Link>
              <div className="flex items-center border-l border-[var(--color-border)] px-[var(--space-sm)]">
                <DeleteEstimateForm estimateId={estimate.id} />
              </div>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </ul>
  );
}
