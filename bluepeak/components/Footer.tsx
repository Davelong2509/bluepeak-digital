import Link from "next/link";
import { Logo } from "./ui/Logo";
import { PROJECTS, NAV_LINKS } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-navy-950">
      <div className="container-bp py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-ice/55">
              The specialist web design agency for landscaping companies.
              Enterprise-grade websites engineered to win premium clients.
            </p>
            <a href="#contact" className="btn-primary mt-6 !px-6 !py-2.5">
              Get a proposal
            </a>
          </div>

          <FooterCol
            title="Agency"
            links={NAV_LINKS.map((l) => ({ label: l.label, href: l.href }))}
          />
          <FooterCol
            title="Our work"
            links={PROJECTS.slice(0, 6).map((p) => ({
              label: p.name,
              href: `/work/${p.slug}`,
            }))}
          />
          <FooterCol
            title="Get in touch"
            links={[
              { label: "hello@bluepeak.digital", href: "#contact" },
              { label: "(305) 555-0142", href: "#contact" },
              { label: "Request a proposal", href: "#contact" },
            ]}
          />
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-sm text-ice/45 md:flex-row">
          <p>© {new Date().getFullYear()} BluePeak Digital. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.6)]" />
            Crafting premium landscaping websites
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-white">{title}</h4>
      <ul className="mt-4 space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-sm text-ice/55 transition-colors hover:text-sky"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
