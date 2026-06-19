"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, PROJECT_CATEGORIES } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Portfolio() {
  const [active, setActive] =
    useState<(typeof PROJECT_CATEGORIES)[number]>("All");
  const filtered =
    active === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="section">
      <div className="container-bp">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Featured portfolio"
            title={
              <>
                Six brands we made{" "}
                <span className="text-gradient">impossible to ignore</span>
              </>
            }
            description="Every project is a full brand and website system — explore the live demos we built for landscaping companies across the country."
          />
        </div>

        <div className="mt-10 flex flex-wrap gap-2.5">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
                active === cat
                  ? "bg-gradient-to-r from-cobalt to-sky text-white shadow-glow-sm"
                  : "glass text-ice/65 hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                layout
                key={p.slug}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <Link
                  href={`/work/${p.slug}`}
                  className="group glass relative block h-full overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
                    <span
                      className="absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white backdrop-blur-md"
                      style={{ background: p.accentSoft, border: `1px solid ${p.accent}55` }}
                    >
                      {p.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: p.accent }}
                      />
                      <span className="text-xs text-ice/45">{p.location}</span>
                    </div>
                    <h3 className="mt-3 flex items-center gap-1.5 text-lg font-semibold text-white">
                      {p.name}
                      <ArrowUpRight
                        size={16}
                        className="text-ice/40 transition group-hover:translate-x-0.5 group-hover:text-sky"
                      />
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ice/55">
                      {p.tagline}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
