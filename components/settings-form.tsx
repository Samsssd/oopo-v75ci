"use client";

import { useActionState } from "react";
import { motion } from "framer-motion";
import { update } from "@/app/actions/profile";
import { UserOutput } from "@/lib/schemas/user";

type ActionState = { error?: string } | null;

export function SettingsForm({
  profile,
}: {
  profile: UserOutput | undefined;
}) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    update,
    null
  );

  const inputClassName =
    "w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-elevated)] px-[var(--space-md)] py-[var(--space-sm)] text-[var(--color-text)] placeholder:text-[var(--color-text-dim)] focus:border-[var(--color-copper)] focus:outline-none focus:ring-1 focus:ring-[var(--color-copper)]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-[var(--space-xl)] shadow-[var(--shadow-card)]"
    >
      <h2 className="mb-[var(--space-lg)] text-xl font-medium">
        Informations de l&apos;entreprise
      </h2>

      <form action={formAction} className="space-y-[var(--space-lg)]">
        <div className="grid gap-[var(--space-md)] sm:grid-cols-2">
          <div className="space-y-[var(--space-xs)]">
            <label
              htmlFor="company_name"
              className="block text-sm font-medium text-[var(--color-text-muted)]"
            >
              Nom de l&apos;entreprise
            </label>
            <input
              id="company_name"
              name="company_name"
              type="text"
              defaultValue={profile?.company_name ?? ""}
              required
              className={inputClassName}
            />
          </div>

          <div className="space-y-[var(--space-xs)]">
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-[var(--color-text-muted)]"
            >
              Téléphone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              defaultValue={profile?.phone ?? ""}
              required
              className={inputClassName}
            />
          </div>

          <div className="space-y-[var(--space-xs)] sm:col-span-2">
            <label
              htmlFor="siret"
              className="block text-sm font-medium text-[var(--color-text-muted)]"
            >
              SIRET
            </label>
            <input
              id="siret"
              name="siret"
              type="text"
              defaultValue={profile?.siret ?? ""}
              required
              className={inputClassName}
            />
          </div>
        </div>

        <div className="space-y-[var(--space-xs)]">
          <label
            htmlFor="address"
            className="block text-sm font-medium text-[var(--color-text-muted)]"
          >
            Adresse
          </label>
          <textarea
            id="address"
            name="address"
            rows={3}
            defaultValue={profile?.address ?? ""}
            required
            className={`${inputClassName} resize-y`}
          />
        </div>

        {state?.error ? (
          <p className="text-sm text-[var(--color-copper)]">{state.error}</p>
        ) : null}

        {state && !state.error ? (
          <p className="text-sm text-[var(--color-volt)]">Profil mis à jour.</p>
        ) : null}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={pending}
            className="rounded-[var(--radius-md)] bg-[var(--color-copper)] px-[var(--space-lg)] py-[var(--space-sm)] font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-copper-bright)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pending ? "Enregistrement..." : "Enregistrer"}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
