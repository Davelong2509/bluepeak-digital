"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { useRef } from "react";
import { Counter } from "./ui/Counter";
import { STATS } from "@/lib/data";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yImage = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yGlow = useTransform(scrollYProgress, [0, 1], [0, 220]);

  return (
    <section ref={ref} className="relative overflow-hidden pb-16 pt-36 md:pt-44">
      <motion.div
        style={{ y: yGlow }}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10"
      >
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-50" />
        <div className="absolute left-1/2 top-[-120px] h-[560px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.45),transparent)] blur-[40px]" />
        <div className="absolute right-[8%] top-[180px] h-[280px] w-[280px] rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.4),transparent)] blur-[30px] animate-float" />
      </motion.div>

      <div className="container-bp grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="eyebrow">
              <Sparkles size={14} /> The landscaping website specialists
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05, ease: EASE }}
            className="h-display mt-6 text-[2.7rem] text-white sm:text-6xl lg:text-[4.2rem]"
          >
            Websites that make
            <br />
            landscapers look{" "}
            <span className="text-gradient">elite.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ice/65"
          >
            BluePeak Digital is the specialist agency that builds enterprise-grade
            websites exclusively for landscaping companies — engineered to win
            premium clients and book more estimates.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#contact" className="btn-primary">
              Get your free proposal <ArrowRight size={16} />
            </a>
            <a href="#portfolio" className="btn-ghost">
              View our work
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 flex items-center gap-3 text-sm text-ice/55"
          >
            <div className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={16} className="fill-sky text-sky" />
              ))}
            </div>
            Rated 5.0 by 140+ landscaping companies
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          className="relative"
        >
          <motion.div style={{ y: yImage }} className="relative">
            <div className="glass-strong overflow-hidden rounded-[1.75rem] p-2.5 shadow-card">
              <div className="flex items-center gap-1.5 px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="ml-3 rounded-md bg-white/5 px-3 py-1 text-[11px] text-ice/50">
                  miamielite.com
                </span>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/hero.jpg"
                  alt="Premium landscaping website designed by BluePeak Digital"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: -20, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
              className="glass-strong absolute -bottom-6 -left-6 hidden rounded-2xl px-5 py-4 shadow-card sm:block"
            >
              <p className="text-2xl font-semibold text-white">
                <Counter value={312} prefix="+" suffix="%" />
              </p>
              <p className="text-xs text-ice/55">Qualified leads</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20, y: -10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease: EASE }}
              className="glass-strong absolute -right-5 top-10 hidden rounded-2xl px-5 py-4 shadow-card sm:block"
            >
              <p className="text-2xl font-semibold text-white">
                <Counter value={0.9} decimals={1} suffix="s" />
              </p>
              <p className="text-xs text-ice/55">Load time</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <div className="container-bp mt-20">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 + i * 0.08, ease: EASE }}
              className="glass rounded-2xl p-6 text-center"
            >
              <p className="text-3xl font-semibold text-white md:text-4xl">
                <Counter
                  value={s.value}
                  decimals={s.decimals}
                  prefix={s.prefix}
                  suffix={s.suffix}
                />
              </p>
              <p className="mt-2 text-xs leading-snug text-ice/55">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
