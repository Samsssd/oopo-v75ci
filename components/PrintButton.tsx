"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-copper)] px-[var(--space-md)] py-[var(--space-sm)] text-sm font-medium text-[var(--color-ink)] shadow-[var(--shadow-glow-copper)] transition-colors hover:bg-[var(--color-copper-bright)]"
    >
      <Printer className="h-4 w-4" />
      Imprimer
    </button>
  );
}
