"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useTransition } from "react";
import { Zap, LogOut, Menu, X } from "lucide-react";
import { signOut } from "@/app/actions/auth";

export function Header({ user }: { user: { email: string | null } | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  const navLinks = user
    ? [
        { href: "/dashboard", label: "Devis" },
        { href: "/services", label: "Prestations" },
        { href: "/settings", label: "Paramètres" },
      ]
    : [];

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-xl"
      style={{
        borderColor: "var(--color-border)",
        backgroundColor: "rgba(10, 10, 11, 0.8)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg transition-transform group-hover:scale-105"
            style={{
              backgroundColor: "var(--color-copper)",
              boxShadow: "var(--shadow-glow-copper)",
            }}
          >
            <Zap className="h-5 w-5" style={{ color: "var(--color-ink)" }} fill="currentColor" />
          </span>
          <span
            className="text-lg font-bold tracking-tight"
            style={{ color: "var(--color-text)" }}
          >
            OOPO
          </span>
        </Link>

        {/* Desktop nav */}
        {user && (
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium transition-colors"
                style={{
                  color: isActive(link.href) ? "var(--color-copper)" : "var(--color-text-muted)",
                  backgroundColor: isActive(link.href) ? "rgba(245, 158, 11, 0.08)" : "transparent",
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        {/* Auth zone */}
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span
                className="text-sm"
                style={{ color: "var(--color-text-muted)" }}
              >
                {user.email}
              </span>
              <button
                type="button"
                disabled={pending}
                onClick={() => startTransition(async () => { await signOut(); })}
                className="flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50"
                style={{
                  borderColor: "var(--color-border-bright)",
                  color: "var(--color-text)",
                }}
              >
                <LogOut className="h-4 w-4" />
                {pending ? "…" : "Déconnexion"}
              </button>
            </>
          ) : (
            <Link
              href="/auth"
              className="rounded-lg px-4 py-2 text-sm font-semibold transition-transform hover:scale-105"
              style={{
                backgroundColor: "var(--color-copper)",
                color: "var(--color-ink)",
              }}
            >
              Se connecter
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-lg"
          style={{ color: "var(--color-text)" }}
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="border-t md:hidden"
          style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
        >
          <div className="space-y-1 px-4 py-4">
            {user ? (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium"
                    style={{
                      color: isActive(link.href) ? "var(--color-copper)" : "var(--color-text)",
                      backgroundColor: isActive(link.href) ? "rgba(245, 158, 11, 0.08)" : "transparent",
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
                <div
                  className="pt-3 mt-3 border-t"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <p className="px-3 pb-2 text-xs" style={{ color: "var(--color-text-dim)" }}>
                    {user.email}
                  </p>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => startTransition(async () => { await signOut(); })}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium disabled:opacity-50"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    <LogOut className="h-4 w-4" />
                    {pending ? "…" : "Déconnexion"}
                  </button>
                </div>
              </>
            ) : (
              <Link
                href="/auth"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold"
                style={{ backgroundColor: "var(--color-copper)", color: "var(--color-ink)" }}
              >
                Se connecter
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
