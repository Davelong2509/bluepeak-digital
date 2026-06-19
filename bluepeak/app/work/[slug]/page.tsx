import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { Logo } from "@/components/ui/Logo";
import { Footer } from "@/components/Footer";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Reveal } from "@/components/ui/Reveal";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const p = PROJECTS.find((x) => x.slug === params.slug);
  if (!p) return {};
  return {
    title: `${p.name} — Case Study`,
    description: p.summary,
    openGraph: { title: `${p.name} — Case Study`, description: p.summary, images: [p.image] },
  };
}

export default function ProjectPage({ params }: Params) {
  const p = PROJECTS.find((x) => x.slug === params.slug);
  if (!p) notFound();

  const others = PROJECTS.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <main className="relative">
      {/* top bar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-950/70 backdrop-blur-xl">
        <div className="container-bp flex items-center justify-between py-4">
          <Link href="/">
            <Logo />
          </Link>
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 text-sm text-ice/70 transition hover:text-white"
          >
            <ArrowLeft size={16} /> All work
          </Link>
        </div>
      </header>

      {/* hero */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]"
          style={{
            background: `radial-gradient(60% 60% at 50% 0%, ${p.accent}33 0%, transparent 70%)`,
          }}
        />
        <div className="container-bp">
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ background: p.accentSoft, color: "#fff", border: `1px solid ${p.accent}66` }}
          >
            {p.category}
          </span>
          <h1 className="h-display mt-6 max-w-4xl text-4xl text-white md:text-6xl">
            {p.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ice/65">{p.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-ice/60">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} style={{ color: p.accent }} /> {p.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar size={16} style={{ color: p.accent }} /> {p.year}
            </span>
            <div className="flex flex-wrap gap-2">
              {p.services.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-ice/70"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* main image */}
      <section className="container-bp">
        <Reveal>
          <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] border border-white/10 shadow-card">
            <Image src={p.image} alt={p.name} fill priority className="object-cover" sizes="100vw" />
            <div
              className="absolute inset-0"
              style={{ background: `linear-gradient(160deg, ${p.accent}22, transparent 55%)` }}
            />
          </div>
        </Reveal>
      </section>

      {/* challenge + solution */}
      <section className="container-bp py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <Reveal>
            <div className="glass h-full rounded-3xl p-8">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-sky">
                The challenge
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ice/70">{p.challenge}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div
              className="h-full rounded-3xl border p-8"
              style={{ borderColor: `${p.accent}40`, background: p.accentSoft }}
            >
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: p.accent }}>
                Our solution
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ice/80">{p.solution}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* results */}
      <section className="container-bp pb-20">
        <Reveal>
          <div className="grid gap-5 sm:grid-cols-3">
            {p.results.map((r) => (
              <div key={r.label} className="glass rounded-3xl p-8 text-center">
                <p className="text-4xl font-bold md:text-5xl" style={{ color: p.accent }}>
                  {r.value}
                </p>
                <p className="mt-2 text-sm text-ice/55">{r.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* before / after */}
      <section className="container-bp pb-20">
        <Reveal>
          <h2 className="h-display text-3xl text-white md:text-4xl">
            Before &amp; <span style={{ color: p.accent }}>after</span>
          </h2>
          <p className="mt-3 max-w-xl text-ice/60">
            Drag to compare the old presence with the BluePeak rebuild.
          </p>
          <div className="mt-8">
            <BeforeAfter
              before={p.gallery[2] ?? p.gallery[1] ?? p.image}
              after={p.image}
              accent={p.accent}
            />
          </div>
        </Reveal>
      </section>

      {/* gallery */}
      <section className="container-bp pb-20">
        <Reveal>
          <h2 className="h-display text-3xl text-white md:text-4xl">Gallery</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {p.gallery.map((g, i) => (
            <Reveal delay={i * 0.08} key={`${g}-${i}`}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
                <Image src={g} alt={`${p.name} gallery ${i + 1}`} fill className="object-cover" sizes="(max-width:768px) 100vw, 360px" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-bp pb-24">
        <div className="glass-strong relative overflow-hidden rounded-[2rem] p-10 text-center md:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{ background: `radial-gradient(50% 80% at 50% 0%, ${p.accent}22, transparent 70%)` }}
          />
          <h2 className="h-display mx-auto max-w-2xl text-3xl text-white md:text-4xl">
            Want results like {p.name.split(" ")[0]}?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ice/65">
            We build one premium landscaping website at a time. Tell us about your
            company and we'll send a free proposal.
          </p>
          <Link href="/#contact" className="btn-primary mx-auto mt-8 w-fit">
            Get your free proposal <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* more work */}
      <section className="container-bp pb-24">
        <h2 className="h-display text-2xl text-white md:text-3xl">More of our work</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/work/${o.slug}`}
              className="group glass relative block overflow-hidden rounded-3xl transition hover:-translate-y-1.5 hover:border-white/20"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={o.image} alt={o.name} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(max-width:768px) 100vw, 360px" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 to-transparent" />
              </div>
              <div className="flex items-center justify-between p-5">
                <span className="font-semibold text-white">{o.name}</span>
                <ArrowUpRight size={16} className="text-ice/40 transition group-hover:text-sky" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
