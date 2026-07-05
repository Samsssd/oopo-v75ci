import { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Connexion - OOPO",
  description: "Connectez-vous ou créez un compte pour gérer vos devis.",
};

export default async function AuthPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-[var(--space-md)] py-[var(--space-xl)]">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-copper)] blur-[128px]" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-[var(--space-lg)] text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-text)]">
            Bienvenue sur OOPO
          </h1>
          <p className="mt-2 text-[var(--color-text-muted)]">
            Connectez-vous pour créer et gérer vos devis.
          </p>
        </div>

        <AuthForm />
      </div>
    </main>
  );
}
