import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { createClient } from "@/lib/supabase/server";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "OOPO — Devis d'électricité sur chantier",
  description:
    "Créez des devis professionnels sur chantier. Catalogue de prestations, calcul automatique de la TVA à 20%, impression A4 immédiate.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="fr" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body
        style={{
          backgroundColor: "var(--color-ink)",
          color: "var(--color-text)",
          fontFamily: "var(--font-inter), var(--font-sans)",
        }}
      >
        <Header user={user ? { email: user.email ?? null } : null} />
        <main className="min-h-[calc(100vh-4rem)]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
