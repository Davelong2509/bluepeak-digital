import { Check } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "./ui/Reveal";

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container-bp">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Everything a landscaping brand needs to{" "}
              <span className="text-gradient">win online</span>
            </>
          }
          description="One specialist team, the full growth stack — from brand and design to SEO, lead funnels, and edge hosting."
        />

        <StaggerGroup className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <StaggerItem key={s.title}>
                <div className="group glass relative h-full overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(closest-side,rgba(59,130,246,0.35),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] text-sky">
                      <Icon size={22} />
                    </span>
                    <h3 className="mt-5 text-xl font-semibold text-white">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-ice/60">
                      {s.description}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {s.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-center gap-2.5 text-sm text-ice/70"
                        >
                          <span className="grid h-5 w-5 place-items-center rounded-full bg-cobalt/20 text-sky">
                            <Check size={12} />
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
