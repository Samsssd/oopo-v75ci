"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Créez votre catalogue",
    desc: "Renseignez vos prestations et leurs prix unitaires HT une seule fois. Ajoutez, modifiez, supprimez à mesure que votre activité évolue.",
  },
  {
    num: "02",
    title: "Sélectionnez sur chantier",
    desc: "Sur le terrain, choisissez les prestations concernées et saisissez les quantités. Le total HT et la TVA à 20% se calculent instantanément.",
  },
  {
    num: "03",
    title: "Imprimez et remettez",
    desc: "Générez un devis au format A4 avec vos coordonnées et celles du client. Imprimez ou envoyez, le devis est prêt à être signé.",
  },
];

export function HowItWorks() {
  return (
    <section
      className="relative py-20 lg:py-28"
      style={{ backgroundColor: "var(--color-ink-2)" }}
    >
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: "var(--color-spark)" }}
          >
            Comment ça marche
          </p>
          <h2
            className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl"
            style={{ color: "var(--color-text)" }}
          >
            Trois étapes, zéro friction.
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative"
            >
              <span
                className="font-mono text-6xl font-bold"
                style={{ color: "var(--color-border-bright)" }}
              >
                {step.num}
              </span>
              <h3 className="mt-4 text-xl font-bold" style={{ color: "var(--color-text)" }}>
                {step.title}
              </h3>
              <p
                className="mt-3 text-base leading-relaxed"
                style={{ color: "var(--color-text-muted)" }}
              >
                {step.desc}
              </p>
              {i < steps.length - 1 && (
                <div
                  className="mt-6 hidden h-px w-full lg:block"
                  style={{
                    background: "linear-gradient(to right, var(--color-border-bright), transparent)",
                  }}
                />
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <Link
            href="/auth"
            className="group inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-semibold transition-transform hover:scale-[1.02]"
            style={{
              backgroundColor: "var(--color-copper)",
              color: "var(--color-ink)",
              boxShadow: "var(--shadow-glow-copper)",
            }}
          >
            Créer mon premier devis
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
