"use client";

import { motion } from "framer-motion";
import { Library, ClipboardList, Percent, Printer } from "lucide-react";

const features = [
  {
    icon: Library,
    title: "Catalogue de prestations",
    desc: "Constituez votre bibliothèque de prestations avec prix unitaire HT. Réutilisez-la sur chaque chantier, sans jamais ressaisir deux fois le même tarif.",
    color: "var(--color-copper)",
    bg: "rgba(245, 158, 11, 0.12)",
  },
  {
    icon: ClipboardList,
    title: "Devis en 2 minutes",
    desc: "Sélectionnez vos prestations, saisissez les quantités. Le total HT et TTC se calcule automatiquement, ligne par ligne, en temps réel.",
    color: "var(--color-spark)",
    bg: "rgba(56, 189, 248, 0.12)",
  },
  {
    icon: Percent,
    title: "TVA 20% automatique",
    desc: "Plus d&apos;erreur de calcul. La TVA à 20% s&apos;applique sur chaque ligne. Le total TTC est prêt à être remis au client, sans recalcul manuel.",
    color: "var(--color-volt)",
    bg: "rgba(163, 230, 53, 0.12)",
  },
  {
    icon: Printer,
    title: "Impression A4",
    desc: "Un devis propre au format A4, prêt à remettre au client. Imprimez directement depuis votre téléphone ou votre tablette sur le chantier.",
    color: "var(--color-copper-bright)",
    bg: "rgba(251, 191, 36, 0.12)",
  },
];

export function FeatureGrid() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: "var(--color-copper)" }}
          >
            Fonctionnalités
          </p>
          <h2
            className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl"
            style={{ color: "var(--color-text)" }}
          >
            Tout ce qu&apos;il faut pour facturer,
            <br />
            <span className="text-gradient-spark">rien de superflu.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-2xl border p-6 transition-colors"
                style={{
                  borderColor: "var(--color-border)",
                  backgroundColor: "var(--color-surface)",
                }}
              >
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-xl transition-transform group-hover:scale-110"
                  style={{ backgroundColor: feature.bg }}
                >
                  <Icon className="h-6 w-6" style={{ color: feature.color }} />
                </span>
                <h3 className="mt-5 text-lg font-bold" style={{ color: "var(--color-text)" }}>
                  {feature.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: "var(--color-text-muted)" }}
                  dangerouslySetInnerHTML={{ __html: feature.desc }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
