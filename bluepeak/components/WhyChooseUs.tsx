import { Check } from "lucide-react";
import { WHY_REASONS, STATS } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { Counter } from "./ui/Counter";

export function WhyChooseUs() {
  return (
    <section id="why" className="section">
      <div className="container-bp grid gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Why BluePeak"
            title={
              <>
                A specialist partner, not a{" "}
                <span className="text-gradient">generalist vendor</span>
              </>
            }
            description="We've earned the right to be picky about who we build for — and it shows in every result."
          />
          <div className="mt-10 space-y-6">
            {WHY_REASONS.map((r, i) => (
              <Reveal delay={i * 0.06} key={r.title}>
                <div className="flex gap-4">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cobalt to-sky text-white shadow-glow-sm">
                    <Check size={17} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{r.title}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ice/60">
                      {r.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <div className="glass-strong relative overflow-hidden rounded-[2rem] p-8 shadow-card md:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.35),transparent)]"
            />
            <p className="relative text-sm font-medium uppercase tracking-[0.2em] text-sky">
              By the numbers
            </p>
            <div className="relative mt-7 grid grid-cols-2 gap-6">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="text-4xl font-bold text-white md:text-5xl">
                    <Counter
                      value={s.value}
                      decimals={s.decimals}
                      prefix={s.prefix}
                      suffix={s.suffix}
                    />
                  </p>
                  <p className="mt-2 text-sm text-ice/55">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="relative mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed text-ice/65">
              “We don't just build pretty websites — we build the most profitable
              marketing asset a landscaping company owns.”
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
