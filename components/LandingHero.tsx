"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Zap, ArrowRight, FileText, Calculator } from "lucide-react";

export function LandingHero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background grid + glow */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div
        className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
        style={{ backgroundColor: "var(--color-copper)" }}
      />
      <div
        className="absolute right-0 top-1/3 h-[300px] w-[300px] rounded-full opacity-10 blur-[100px]"
        style={{ backgroundColor: "var(--color-spark)" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-24 sm:px-6 lg:px-8 lg:pt-28 lg:pb-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left: copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium"
              style={{
                borderColor: "var(--color-border-bright)",
                backgroundColor: "var(--color-surface)",
                color: "var(--color-text-muted)",
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: "var(--color-volt)" }}
              />
              Conçu pour les électriciens sur le terrain
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
              style={{ color: "var(--color-text)" }}
            >
              Vos devis chantier,
              <br />
              <span className="text-gradient-copper">en un éclair.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 max-w-lg text-lg leading-relaxed"
              style={{ color: "var(--color-text-muted)" }}
            >
              OOPO transforme votre catalogue de prestations en devis
              professionnels. Calcul automatique de la TVA à 20%, impression A4
              immédiate, fin du papier et des calculs manuels.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                href="/auth"
                className="group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold transition-transform hover:scale-[1.02]"
                style={{
                  backgroundColor: "var(--color-copper)",
                  color: "var(--color-ink)",
                  boxShadow: "var(--shadow-glow-copper)",
                }}
              >
                Commencer gratuitement
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/auth"
                className="inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-base font-semibold transition-colors"
                style={{
                  borderColor: "var(--color-border-bright)",
                  color: "var(--color-text)",
                }}
              >
                Voir une démo
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex items-center gap-6 text-sm"
              style={{ color: "var(--color-text-dim)" }}
            >
              <span className="flex items-center gap-2">
                <Calculator className="h-4 w-4" style={{ color: "var(--color-copper)" }} />
                TVA 20% auto
              </span>
              <span className="flex items-center gap-2">
                <FileText className="h-4 w-4" style={{ color: "var(--color-spark)" }} />
                Format A4
              </span>
              <span className="flex items-center gap-2">
                <Zap className="h-4 w-4" style={{ color: "var(--color-volt)" }} />
                2 min par devis
              </span>
            </motion.div>
          </div>

          {/* Right: visual mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div
              className="relative rounded-2xl border p-6"
              style={{
                borderColor: "var(--color-border-bright)",
                backgroundColor: "var(--color-surface)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              {/* Mock estimate header */}
              <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: "var(--color-border)" }}>
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-lg"
                    style={{ backgroundColor: "var(--color-copper)" }}
                  >
                    <Zap className="h-4 w-4" style={{ color: "var(--color-ink)" }} fill="currentColor" />
                  </span>
                  <span className="font-bold" style={{ color: "var(--color-text)" }}>DEVIS N° 0042</span>
                </div>
                <span className="text-xs" style={{ color: "var(--color-text-dim)" }}>15/01/2025</span>
              </div>

              {/* Mock line items */}
              <div className="mt-4 space-y-2.5">
                {[
                  { name: "Pose prise 2P+T", qty: 8, price: 45 },
                  { name: "Tableau électrique", qty: 1, price: 380 },
                  { name: "Spot LED encastré", qty: 12, price: 35 },
                ].map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.12 }}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5"
                    style={{ backgroundColor: "var(--color-surface-2)" }}
                  >
                    <span className="text-sm" style={{ color: "var(--color-text)" }}>{item.name}</span>
                    <span className="font-mono text-sm" style={{ color: "var(--color-text-muted)" }}>
                      {item.qty} × {item.price} €
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Mock totals */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.9 }}
                className="mt-5 space-y-2 border-t pt-4"
                style={{ borderColor: "var(--color-border)" }}
              >
                <div className="flex justify-between text-sm" style={{ color: "var(--color-text-muted)" }}>
                  <span>Total HT</span>
                  <span className="font-mono">1 016,00 €</span>
                </div>
                <div className="flex justify-between text-sm" style={{ color: "var(--color-text-muted)" }}>
                  <span>TVA 20%</span>
                  <span className="font-mono">203,20 €</span>
                </div>
                <div
                  className="flex justify-between rounded-lg px-3 py-2.5 text-base font-bold"
                  style={{ backgroundColor: "rgba(245, 158, 11, 0.1)", color: "var(--color-copper-bright)" }}
                >
                  <span>Total TTC</span>
                  <span className="font-mono">1 219,20 €</span>
                </div>
              </motion.div>
            </div>

            {/* Floating spark badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="absolute -bottom-4 -left-4 flex items-center gap-2 rounded-xl border px-4 py-3"
              style={{
                borderColor: "var(--color-border-bright)",
                backgroundColor: "var(--color-elevated)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg"
                style={{ backgroundColor: "rgba(163, 230, 53, 0.15)" }}
              >
                <Zap className="h-4 w-4" style={{ color: "var(--color-volt)" }} fill="currentColor" />
              </span>
              <div>
                <p className="text-xs" style={{ color: "var(--color-text-dim)" }}>Calculé en</p>
                <p className="text-sm font-bold" style={{ color: "var(--color-text)" }}>0,3 secondes</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
