import { PROCESS } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

export function Process() {
  return (
    <section id="process" className="section">
      <div className="container-bp">
        <div className="flex justify-center">
          <SectionHeading
            center
            eyebrow="How we work"
            title={
              <>
                A proven path from{" "}
                <span className="text-gradient">idea to leads</span>
              </>
            }
            description="Tight, transparent milestones. You see real design in week one — and a launched, optimized site in weeks."
          />
        </div>

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-cobalt/40 to-transparent md:block"
          />
          <div className="grid gap-6 md:grid-cols-4">
            {PROCESS.map((s, i) => (
              <Reveal delay={i * 0.08} key={s.step}>
                <div className="glass relative h-full rounded-3xl p-7">
                  <span className="text-gradient-blue text-5xl font-bold">
                    {s.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ice/60">
                    {s.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
