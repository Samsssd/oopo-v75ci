"use client";

import { useActionState, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { create, deleteService, update } from "@/app/actions/services";
import { ServicesRow } from "@/lib/supabase/tables";

type ActionState = { error?: string } | null;

async function saveService(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const id = formData.get("id");
  const isUpdate = typeof id === "string" && id.length > 0;

  const result: unknown = isUpdate
    ? await update(null, formData)
    : await create(null, formData);

  if (
    result &&
    typeof result === "object" &&
    "error" in result &&
    typeof (result as Record<string, unknown>).error === "string"
  ) {
    return { error: (result as Record<string, unknown>).error as string };
  }

  return { error: undefined };
}

async function deleteServiceAdapter(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const result: unknown = await deleteService(null, formData);

  if (
    result &&
    typeof result === "object" &&
    "error" in result &&
    typeof (result as Record<string, unknown>).error === "string"
  ) {
    return { error: (result as Record<string, unknown>).error as string };
  }

  return { error: undefined };
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
}

interface ServicesClientProps {
  services: ServicesRow[];
  fetchError?: string;
}

export function ServicesClient({ services, fetchError }: ServicesClientProps) {
  const [editing, setEditing] = useState<ServicesRow | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [displayError, setDisplayError] = useState<string | null>(null);

  const [saveState, saveDispatch, isSavePending] = useActionState<
    ActionState,
    FormData
  >(saveService, null);

  const [deleteState, deleteDispatch, isDeletePending] = useActionState<
    ActionState,
    FormData
  >(deleteServiceAdapter, null);

  useEffect(() => {
    if (saveState?.error) {
      setDisplayError(saveState.error);
    } else if (saveState) {
      setDisplayError(null);
      setEditing(null);
      setIsFormOpen(false);
    }
  }, [saveState]);

  useEffect(() => {
    if (deleteState?.error) {
      setDisplayError(deleteState.error);
    } else if (deleteState) {
      setDisplayError(null);
    }
  }, [deleteState]);

  const openCreateForm = () => {
    setEditing(null);
    setIsFormOpen(true);
    setDisplayError(null);
  };

  const openEditForm = (service: ServicesRow) => {
    setEditing(service);
    setIsFormOpen(true);
    setDisplayError(null);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditing(null);
    setDisplayError(null);
  };

  const handleDelete = (service: ServicesRow) => {
    if (!window.confirm(`Supprimer la prestation « ${service.name} » ?`)) {
      return;
    }

    const formData = new FormData();
    formData.append("id", service.id);
    deleteDispatch(formData);
  };

  return (
    <main className="min-h-screen bg-[var(--color-ink)] px-[var(--space-md)] py-[var(--space-xl)]">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-[var(--space-sm)] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-text)]">
              Catalogue de prestations
            </h1>
            <p className="mt-1 text-[var(--color-text-muted)]">
              Gérez vos tarifs unitaires hors taxes.
            </p>
          </div>

          {!isFormOpen && (
            <motion.button
              type="button"
              onClick={openCreateForm}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-[var(--space-sm)] rounded-[var(--radius-md)] bg-[var(--color-copper)] px-[var(--space-md)] py-[var(--space-sm)] font-medium text-[var(--color-ink)] shadow-[var(--shadow-glow-copper)] transition-colors hover:bg-[var(--color-copper-bright)]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Ajouter une prestation
            </motion.button>
          )}
        </div>

        <section className="mt-[var(--space-lg)] rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-[var(--space-lg)] shadow-[var(--shadow-card)]">
          <AnimatePresence>
            {isFormOpen && (
              <motion.form
                key={editing ? `edit-${editing.id}` : "create"}
                action={saveDispatch}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-[var(--space-lg)] overflow-hidden border-b border-[var(--color-border)] pb-[var(--space-lg)]"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-medium text-[var(--color-text)]">
                    {editing
                      ? "Modifier la prestation"
                      : "Nouvelle prestation"}
                  </h2>
                  <button
                    type="button"
                    onClick={closeForm}
                    disabled={isSavePending}
                    className="rounded-[var(--radius-md)] p-2 text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-elevated)] hover:text-[var(--color-text)] disabled:opacity-60"
                    aria-label="Fermer le formulaire"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-[var(--space-md)] grid gap-[var(--space-md)] sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="service-name"
                      className="block text-sm font-medium text-[var(--color-text-muted)]"
                    >
                      Nom de la prestation
                    </label>
                    <input
                      id="service-name"
                      name="name"
                      type="text"
                      required
                      defaultValue={editing?.name ?? ""}
                      placeholder="Exemple : Pose d&apos;un interrupteur"
                      className="mt-1 w-full rounded-[var(--radius-md)] border border-[var(--color-border-bright)] bg-[var(--color-elevated)] px-[var(--space-md)] py-[var(--space-sm)] text-[var(--color-text)] placeholder:text-[var(--color-text-dim)] focus:border-[var(--color-copper)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service-price"
                      className="block text-sm font-medium text-[var(--color-text-muted)]"
                    >
                      Prix unitaire HT
                    </label>
                    <input
                      id="service-price"
                      name="unit_price"
                      type="number"
                      step="0.01"
                      min="0"
                      required
                      defaultValue={editing?.unit_price ?? ""}
                      placeholder="0,00"
                      className="mt-1 w-full rounded-[var(--radius-md)] border border-[var(--color-border-bright)] bg-[var(--color-elevated)] px-[var(--space-md)] py-[var(--space-sm)] text-[var(--color-text)] placeholder:text-[var(--color-text-dim)] focus:border-[var(--color-copper)] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="service-description"
                      className="block text-sm font-medium text-[var(--color-text-muted)]"
                    >
                      Description{" "}
                      <span className="text-[var(--color-text-dim)]">
                        (optionnel)
                      </span>
                    </label>
                    <textarea
                      id="service-description"
                      name="description"
                      rows={2}
                      defaultValue={editing?.description ?? ""}
                      placeholder="Détail de la prestation..."
                      className="mt-1 w-full resize-none rounded-[var(--radius-md)] border border-[var(--color-border-bright)] bg-[var(--color-elevated)] px-[var(--space-md)] py-[var(--space-sm)] text-[var(--color-text)] placeholder:text-[var(--color-text-dim)] focus:border-[var(--color-copper)] focus:outline-none"
                    />
                  </div>
                </div>

                {editing && (
                  <input type="hidden" name="id" value={editing.id} />
                )}

                {displayError && (
                  <p
                    className="mt-[var(--space-md)] text-sm text-[var(--color-copper-bright)]"
                    role="alert"
                  >
                    {displayError}
                  </p>
                )}

                <div className="mt-[var(--space-md)] flex items-center gap-[var(--space-md)]">
                  <button
                    type="submit"
                    disabled={isSavePending}
                    className="inline-flex items-center gap-[var(--space-sm)] rounded-[var(--radius-md)] bg-[var(--color-copper)] px-[var(--space-md)] py-[var(--space-sm)] font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-copper-bright)] disabled:opacity-60"
                  >
                    {isSavePending
                      ? editing
                        ? "Enregistrement..."
                        : "Création..."
                      : editing
                        ? "Enregistrer"
                        : "Créer la prestation"}
                  </button>
                  <button
                    type="button"
                    onClick={closeForm}
                    disabled={isSavePending}
                    className="rounded-[var(--radius-md)] px-[var(--space-md)] py-[var(--space-sm)] text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-elevated)] hover:text-[var(--color-text)] disabled:opacity-60"
                  >
                    Annuler
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {fetchError && !isFormOpen && (
            <div
              className="mb-[var(--space-md)] rounded-[var(--radius-md)] border border-[var(--color-copper-deep)]/30 bg-[var(--color-copper-deep)]/10 p-[var(--space-md)] text-sm text-[var(--color-copper-bright)]"
              role="alert"
            >
              {fetchError}
            </div>
          )}

          {services.length === 0 ? (
            <div className="py-[var(--space-2xl)] text-center">
              <p className="text-lg font-medium text-[var(--color-text)]">
                Aucune prestation enregistrée
              </p>
              <p className="mt-2 text-[var(--color-text-muted)]">
                Ajoutez votre première prestation pour construire vos devis plus
                vite.
              </p>
              {!isFormOpen && (
                <button
                  type="button"
                  onClick={openCreateForm}
                  className="mt-[var(--space-lg)] inline-flex items-center gap-[var(--space-sm)] rounded-[var(--radius-md)] bg-[var(--color-copper)] px-[var(--space-md)] py-[var(--space-sm)] font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-copper-bright)]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Ajouter une prestation
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--color-border-bright)] text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    <th className="py-3 pr-4">Prestation</th>
                    <th className="py-3 pr-4">Description</th>
                    <th className="py-3 pr-4 text-right">Prix unitaire HT</th>
                    <th className="py-3 pl-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {services.map((service: ServicesRow) => (
                    <motion.tr
                      key={service.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="group hover:bg-[var(--color-surface-2)]"
                    >
                      <td className="py-4 pr-4 font-medium text-[var(--color-text)]">
                        {service.name}
                      </td>
                      <td className="py-4 pr-4 text-[var(--color-text-muted)]">
                        {service.description || (
                          <span className="text-[var(--color-text-dim)]">
                            —
                          </span>
                        )}
                      </td>
                      <td className="py-4 pr-4 text-right font-mono text-[var(--color-copper-bright)]">
                        {formatCurrency(service.unit_price)}
                      </td>
                      <td className="py-4 pl-4 text-right">
                        <div className="flex items-center justify-end gap-[var(--space-sm)]">
                          <button
                            type="button"
                            onClick={() => openEditForm(service)}
                            disabled={isSavePending || isDeletePending}
                            className="inline-flex items-center gap-[var(--space-xs)] rounded-[var(--radius-md)] px-[var(--space-sm)] py-[var(--space-xs)] text-sm text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-elevated)] hover:text-[var(--color-copper-bright)] disabled:opacity-60"
                          >
                            <Pencil
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                            Modifier
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(service)}
                            disabled={isSavePending || isDeletePending}
                            className="inline-flex items-center gap-[var(--space-xs)] rounded-[var(--radius-md)] px-[var(--space-sm)] py-[var(--space-xs)] text-sm text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-elevated)] hover:text-[var(--color-text)] disabled:opacity-60"
                          >
                            <Trash2
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                            Supprimer
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
