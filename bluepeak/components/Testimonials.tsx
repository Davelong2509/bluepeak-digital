import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { SectionHeading } from "./ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "./ui/Reveal";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}

export function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container-bp">
        <div className="flex justify-center">
          <SectionHeading
            center
            eyebrow="Testimonials"
            title={
              <>
                Loved by the owners who{" "}
                <span className="text-gradient">trusted us</span>
              </>
            }
          />
        </div>

        <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <StaggerItem key={t.name}>
              <figure className="glass relative h-full overflow-hidden rounded-3xl p-8">
                <span
                  aria-hidden
                  className="absolute left-0 top-0 h-full w-1"
                  style={{ background: t.accent }}
                />
                <Quote
                  size={34}
                  className="text-white/10"
                  style={{ color: `${t.accent}55` }}
                />
                <blockquote className="mt-3 text-lg leading-relaxed text-ice/85">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3.5">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-full text-sm font-semibold text-white"
                    style={{ background: `${t.accent}33`, border: `1px solid ${t.accent}66` }}
                  >
                    {initials(t.name)}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{t.name}</p>
                    <p className="text-sm text-ice/55">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
