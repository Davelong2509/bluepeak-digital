import { Leaf } from "lucide-react";
import { TRUSTED } from "@/lib/data";

export function TrustedBy() {
  const items = [...TRUSTED, ...TRUSTED];
  return (
    <section className="relative border-y border-white/5 bg-white/[0.015] py-14">
      <div className="container-bp">
        <p className="text-center text-xs font-medium uppercase tracking-[0.28em] text-ice/40">
          Trusted by landscaping businesses nationwide
        </p>
        <div className="relative mt-9 overflow-hidden mask-fade-x">
          <div className="flex w-max animate-marquee gap-4">
            {items.map((name, i) => (
              <div
                key={`${name}-${i}`}
                className="glass flex items-center gap-2.5 whitespace-nowrap rounded-full px-6 py-3"
              >
                <span className="grid h-6 w-6 place-items-center rounded-lg bg-gradient-to-br from-cobalt to-sky">
                  <Leaf size={13} className="text-white" />
                </span>
                <span className="text-sm font-medium text-ice/75">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
