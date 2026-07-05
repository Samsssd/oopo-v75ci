import Link from "next/link";
import { Zap } from "lucide-react";

export function Footer() {
  const links = [
    { href: "/", label: "Accueil" },
    { href: "/dashboard", label: "Devis" },
    { href: "/services", label: "Prestations" },
    { href: "/settings", label: "Paramètres" },
  ];

  return (
    <footer
      className="border-t"
      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-ink-2)" }}
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{ backgroundColor: "var(--color-copper)" }}
            >
              <Zap className="h-4 w-4" style={{ color: "var(--color-ink)" }} fill="currentColor" />
            </span>
            <span className="text-base font-bold tracking-tight" style={{ color: "var(--color-text)" }}>
              OOPO
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm transition-colors hover:text-[var(--color-copper)]"
                style={{ color: "var(--color-text-muted)" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div
          className="mt-8 border-t pt-6 flex flex-col items-center justify-between gap-2 sm:flex-row"
          style={{ borderColor: "var(--color-border)" }}
        >
          <p className="text-xs" style={{ color: "var(--color-text-dim)" }}>
            © {new Date().getFullYear()} OOPO — Devis d&apos;électricité sur chantier
          </p>
          <p className="text-xs" style={{ color: "var(--color-text-dim)" }}>
            TVA 20% calculée automatiquement
          </p>
        </div>
      </div>
    </footer>
  );
}
