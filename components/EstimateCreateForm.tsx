"use client";

import { useEffect, useMemo, useState } from "react";
import { useActionState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertCircle, FileText, Zap } from "lucide-react";
import { createEstimate } from "@/app/actions/estimates";
import { ServicesRow } from "@/lib/supabase/tables";

type LineItem = {
  service_id: string;
  service_name: string;
  unit_price: number;
  quantity: number;
};

export function EstimateCreateForm({ services }: { services: ServicesRow[] }) {
  const [state, dispatch, isPending] = useActionState(createEstimate, null);
  const router = useRouter();

  const [clientName, setClientName] = useState("");
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState<LineItem[]>([]);

  useEffect(() => {
    if (state?.id) {
      router.push(`/estimates/${state.id}`);
    }
  }, [state, router]);

  const toggleService = (service: ServicesRow) => {
    setItems((prev) => {
      const exists = prev.find((item) => item.service_id === service.id);
      if (exists) {
        return prev.filter((item) => item.service_id !== service.id);
      }
      return [
        ...prev,
        {
          service_id: service.id,
          service_name: service.name,
          unit_price: service.unit_price,
          quantity: 1,
        },
      ];
    });
  };

  const updateQuantity = (serviceId: string, quantity: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.service_id === serviceId ? { ...item, quantity } : item
      )
    );
  };

  const { subtotal, tva, total } = useMemo(() => {
    const sum = items.reduce(
      (acc, item) => acc + item.unit_price * item.quantity,
      0
    );
    const tax = sum * 0.2;
    return { subtotal: sum, tva: tax, total: sum + tax };
  }, [items]);

  const itemsJson = useMemo(() => JSON.stringify(items), [items]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(value);

  return (
    <form action={dispatch} className="space-y-8">
      {state?.error && (
        <div className="flex items-center gap-3 rounded-lg border border-[var(--color-copper)] bg-[var(--color-surface-2)] px-4 py-3 text-[var(--color-copper-bright)]">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <p className="text-sm">{state.error}</p>
        </div>
      )}

      <div className="grid gap-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)]">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="client_name"
              className="text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]"
            >
              Nom du client
            </label>
            <input
              id="client_name"
              name="client_name"
              type="text"
              required
              value={clientName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setClientName(e.target.value)
              }
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-elevated)] px-4 py-2.5 text-[var(--color-text)] placeholder-[var(--color-text-dim)] outline-none transition focus:border-[var(--color-copper)] focus:ring-2 focus:ring-[var(--color-copper)]/20"
              placeholder="Ex: Dupont Construction"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="date"
              className="text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]"
            >
              Date du devis
            </label>
            <input
              id="date"
              name="date"
              type="date"
              required
              value={date}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setDate(e.target.value)
              }
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-elevated)] px-4 py-2.5 text-[var(--color-text)] outline-none transition focus:border-[var(--color-copper)] focus:ring-2 focus:ring-[var(--color-copper)]/20"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="notes"
            className="text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]"
          >
            Notes (optionnel)
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            value={notes}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              setNotes(e.target.value)
            }
            className="w-full resize-none rounded-lg border border-[var(--color-border)] bg-[var(--color-elevated)] px-4 py-2.5 text-[var(--color-text)] placeholder-[var(--color-text-dim)] outline-none transition focus:border-[var(--color-copper)] focus:ring-2 focus:ring-[var(--color-copper)]/20"
            placeholder="Conditions, délais, informations complémentaires..."
          />
        </div>
      </div>

      <input type="hidden" name="items" value={itemsJson} />
      <input type="hidden" name="total_ht" value={subtotal.toFixed(2)} />
      <input type="hidden" name="total_ttc" value={total.toFixed(2)} />

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)]">
        <h2 className="mb-6 flex items-center gap-2 text-lg font-medium">
          <Zap className="h-5 w-5 text-[var(--color-copper)]" />
          Prestations
        </h2>

        {services.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[var(--color-border-bright)] bg-[var(--color-ink-2)] p-8 text-center">
            <p className="text-[var(--color-text-muted)]">
              Vous n&apos;avez pas encore de prestations.
            </p>
            <Link
              href="/services"
              className="mt-4 inline-block text-[var(--color-copper)] hover:text-[var(--color-copper-bright)]"
            >
              Créer une prestation
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {services.map((service) => {
              const item = items.find((i) => i.service_id === service.id);
              const selected = Boolean(item);

              return (
                <div
                  key={service.id}
                  className={`rounded-xl border bg-[var(--color-surface-2)] p-4 transition ${
                    selected
                      ? "border-[var(--color-copper)] shadow-[var(--shadow-glow-copper)]"
                      : "border-[var(--color-border)] hover:border-[var(--color-border-bright)]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      id={`service-${service.id}`}
                      type="checkbox"
                      checked={selected}
                      onChange={() => toggleService(service)}
                      className="mt-1 h-5 w-5 accent-[var(--color-copper)]"
                    />
                    <label
                      htmlFor={`service-${service.id}`}
                      className="flex-1 cursor-pointer"
                    >
                      <div className="font-medium text-[var(--color-text)]">
                        {service.name}
                      </div>
                      <div className="text-sm text-[var(--color-text-muted)]">
                        {formatCurrency(service.unit_price)} HT / unité
                      </div>
                    </label>
                  </div>

                  {selected && item && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 overflow-hidden border-t border-[var(--color-border)] pt-4"
                    >
                      <div className="flex flex-wrap items-end gap-4">
                        <div className="space-y-1">
                          <label
                            htmlFor={`qty-${service.id}`}
                            className="text-xs text-[var(--color-text-muted)]"
                          >
                            Quantité
                          </label>
                          <input
                            id={`qty-${service.id}`}
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.quantity}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) =>
                              updateQuantity(
                                service.id,
                                parseFloat(e.target.value) || 0
                              )
                            }
                            className="w-24 rounded-lg border border-[var(--color-border)] bg-[var(--color-elevated)] px-3 py-2 text-[var(--color-text)] outline-none focus:border-[var(--color-copper)]"
                          />
                        </div>
                        <div className="ml-auto text-right">
                          <div className="text-xs text-[var(--color-text-muted)]">
                            Total ligne
                          </div>
                          <div className="font-mono text-[var(--color-copper-bright)]">
                            {formatCurrency(
                              item.quantity * item.unit_price
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-ink-2)] p-6 shadow-[var(--shadow-card)]">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-medium">
          <FileText className="h-5 w-5 text-[var(--color-spark)]" />
          Récapitulatif
        </h2>
        <div className="space-y-2">
          <div className="flex justify-between text-[var(--color-text-muted)]">
            <span>Total HT</span>
            <span className="font-mono text-[var(--color-text)]">
              {formatCurrency(subtotal)}
            </span>
          </div>
          <div className="flex justify-between text-[var(--color-text-muted)]">
            <span>TVA (20%)</span>
            <span className="font-mono text-[var(--color-text)]">
              {formatCurrency(tva)}
            </span>
          </div>
          <div className="flex justify-between border-t border-[var(--color-border)] pt-3 text-lg font-semibold">
            <span>Total TTC</span>
            <span className="font-mono text-[var(--color-copper-bright)]">
              {formatCurrency(total)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isPending || items.length === 0}
          className="rounded-lg bg-[var(--color-copper)] px-6 py-3 font-medium text-[var(--color-ink)] transition hover:bg-[var(--color-copper-bright)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "Création en cours..." : "Créer le devis"}
        </button>
      </div>
    </form>
  );
}
