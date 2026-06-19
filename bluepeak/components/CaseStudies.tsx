import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { cn } from "@/lib/utils";

const FEATURED = ["miami-elite-landscaping", "paradise-outdoor-living", "coastal-landscape-solutions"];

export function CaseStudies() {
  const studies = FEATURED.map((s) => PROJECTS.find((p) => p.slug === s)!).filter(Boolean);

  return (
    <section id="case-studies" className="section">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container-bp">
        <SectionHeading
          eyebrow="Case studies"
          title={
            <>
              Real brands. <span className="text-gradient">Real results.</span>
            </>
          }
          description="A look behind a few of our flagship launches — and the growth they unlocked."
        />

        <div className="mt-16 space-y-10">
          {studies.map((p, i) => (
            <Reveal key={p.slug}>
              <div
                className={cn(
                  "glass grid items-center gap-8 overflow-hidden rounded-[2rem] p-6 md:grid-cols-2 md:p-8",
                  i % 2 === 1 && "md:[&>*:first-child]:order-2"
                )}
              >
                <div className="relative aspect-[16/11] overflow-hidden rounded-2xl">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 540px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(130deg, ${p.accent}22, transparent 60%)`,
                    }}
                  />
                </div>

                <div>
                  <span
                    className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide"
                    style={{ background: p.accentSoft, color: "#fff", border: `1px solid ${p.accent}55` }}
                  >
                    {p.category} · {p.location}
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold text-white md:text-3xl">
                    {p.name}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ice/60">
                    {p.challenge}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {p.results.map((r) => (
                      <div
                        key={r.label}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center"
                      >
                        <p
                          className="text-xl font-bold md:text-2xl"
                          style={{ color: p.accent }}
                        >
                          {r.value}
                        </p>
                        <p className="mt-1 text-[11px] leading-tight text-ice/50">
                          {r.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <Link
                    href={`/work/${p.slug}`}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-sky transition hover:gap-3"
                  >
                    Read the full case study <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
