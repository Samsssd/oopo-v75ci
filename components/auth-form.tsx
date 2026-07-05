"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, Loader2, Zap } from "lucide-react";
import { signIn, signUp } from "@/app/actions/auth";

type ActionResult = { error?: string } | null;

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  const [signInState, signInAction, signInPending] = useActionState(
    signIn as unknown as (
      prevState: ActionResult,
      formData: FormData,
    ) => Promise<ActionResult>,
    null,
  );

  const [signUpState, signUpAction, signUpPending] = useActionState(
    signUp as unknown as (
      prevState: ActionResult,
      formData: FormData,
    ) => Promise<ActionResult>,
    null,
  );

  const pending = signInPending || signUpPending;
  const currentState = mode === "signin" ? signInState : signUpState;

  useEffect(() => {
    const state = mode === "signin" ? signInState : signUpState;
    if (state && !state.error) {
      router.push("/dashboard");
    }
  }, [mode, signInState, signUpState, router]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-2)] p-[var(--space-lg)] shadow-[var(--shadow-card)]"
    >
      <div className="mb-[var(--space-md)] flex items-center gap-[var(--space-sm)]">
        <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-copper)] text-[var(--color-ink)]">
          <Zap className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-medium text-[var(--color-text)]">
            {mode === "signin" ? "Connexion" : "Créer un compte"}
          </h2>
          <p className="text-sm text-[var(--color-text-muted)]">
            {mode === "signin"
              ? "Accédez à votre tableau de bord"
              : "Commencez à créer vos devis"}
          </p>
        </div>
      </div>

      <form
        action={mode === "signin" ? signInAction : signUpAction}
        className="space-y-[var(--space-md)]"
      >
        <div className="space-y-[var(--space-sm)]">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-[var(--color-text)]"
          >
            Adresse e-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="vous@exemple.fr"
            className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-elevated)] px-[var(--space-sm)] py-[var(--space-sm)] text-[var(--color-text)] placeholder:text-[var(--color-text-dim)] outline-none transition-colors focus:border-[var(--color-copper)] focus:ring-1 focus:ring-[var(--color-copper)]"
          />
        </div>

        <div className="space-y-[var(--space-sm)]">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-[var(--color-text)]"
          >
            Mot de passe
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
            minLength={6}
            required
            placeholder="••••••••"
            className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-elevated)] px-[var(--space-sm)] py-[var(--space-sm)] text-[var(--color-text)] placeholder:text-[var(--color-text-dim)] outline-none transition-colors focus:border-[var(--color-copper)] focus:ring-1 focus:ring-[var(--color-copper)]"
          />
        </div>

        <AnimatePresence mode="wait">
          {mode === "signup" && (
            <motion.div
              key="full_name"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-[var(--space-sm)] overflow-hidden"
            >
              <label
                htmlFor="full_name"
                className="block text-sm font-medium text-[var(--color-text)]"
              >
                Nom complet
              </label>
              <input
                id="full_name"
                name="full_name"
                type="text"
                autoComplete="name"
                required
                placeholder="Jean Dupont"
                className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-elevated)] px-[var(--space-sm)] py-[var(--space-sm)] text-[var(--color-text)] placeholder:text-[var(--color-text-dim)] outline-none transition-colors focus:border-[var(--color-copper)] focus:ring-1 focus:ring-[var(--color-copper)]"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {currentState?.error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              role="alert"
              className="flex items-start gap-[var(--space-sm)] rounded-[var(--radius-md)] border border-red-500/30 bg-red-500/10 p-[var(--space-sm)] text-sm text-red-400"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{currentState.error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="submit"
          disabled={pending}
          className="flex w-full items-center justify-center gap-[var(--space-sm)] rounded-[var(--radius-md)] bg-[var(--color-copper)] px-[var(--space-md)] py-[var(--space-sm)] font-medium text-[var(--color-ink)] transition-all hover:bg-[var(--color-copper-bright)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending && <Loader2 className="h-4 w-4 animate-spin" />}
          {mode === "signin" ? "Se connecter" : "Créer mon compte"}
        </button>
      </form>

      <div className="mt-[var(--space-md)] text-center text-sm text-[var(--color-text-muted)]">
        {mode === "signin" ? (
          <>
            Pas encore de compte ?{" "}
            <button
              type="button"
              onClick={() => setMode("signup")}
              className="font-medium text-[var(--color-copper)] hover:text-[var(--color-copper-bright)]"
            >
              Inscrivez-vous
            </button>
          </>
        ) : (
          <>
            J&apos;ai déjà un compte{" "}
            <button
              type="button"
              onClick={() => setMode("signin")}
              className="font-medium text-[var(--color-copper)] hover:text-[var(--color-copper-bright)]"
            >
              Connectez-vous
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
}
