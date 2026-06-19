"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, Phone, Clock } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";

const SERVICES = [
  "New website design",
  "Rebrand + website",
  "Local SEO & lead gen",
  "Booking / quote funnel",
  "Not sure yet",
];

const BUDGETS = ["$5k – $10k", "$10k – $20k", "$20k – $40k", "$40k+"];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      // showcase: still resolve to success state
    }
    setStatus("success");
  }

  return (
    <section id="contact" className="section">
      <div className="container-bp">
        <div className="glass-strong overflow-hidden rounded-[2.25rem] shadow-card">
          <div className="grid lg:grid-cols-2">
            {/* Left — pitch */}
            <div className="relative overflow-hidden p-9 md:p-12">
              <div
                aria-hidden
                className="pointer-events-none absolute -left-16 -top-16 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.5),transparent)]"
              />
              <div className="relative">
                <SectionHeading
                  eyebrow="Get started"
                  title={
                    <>
                      Let's build your{" "}
                      <span className="text-gradient">unfair advantage</span>
                    </>
                  }
                  description="Tell us about your company and we'll send back a free proposal — strategy, timeline, and a preview of what your new site could look like."
                />
                <div className="mt-9 space-y-4">
                  {[
                    { icon: Clock, label: "Proposal back within 1 business day" },
                    { icon: Mail, label: "hello@bluepeak.digital" },
                    { icon: Phone, label: "(305) 555-0142" },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-3 text-ice/70">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-sky">
                        <Icon size={17} />
                      </span>
                      <span className="text-sm">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — form */}
            <div className="border-t border-white/10 bg-white/[0.02] p-9 md:p-12 lg:border-l lg:border-t-0">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-cobalt to-sky text-white shadow-glow">
                    <CheckCircle2 size={30} />
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold text-white">
                    Proposal request received
                  </h3>
                  <p className="mt-3 max-w-sm text-ice/60">
                    Thanks — we've got your details. A BluePeak strategist will be in
                    touch within one business day with your custom proposal.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field name="name" label="Full name" placeholder="Jane Smith" required />
                    <Field name="company" label="Company" placeholder="Smith Landscaping" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      name="email"
                      type="email"
                      label="Email"
                      placeholder="jane@company.com"
                      required
                    />
                    <Field name="phone" label="Phone" placeholder="(555) 000-0000" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Select name="service" label="What do you need?" options={SERVICES} />
                    <Select name="budget" label="Budget range" options={BUDGETS} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-ice/55">
                      Tell us about your project
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="We're a 6-truck residential crew in Tampa looking to win higher-end jobs..."
                      className="w-full resize-none rounded-2xl border border-white/10 bg-navy-900/60 px-4 py-3 text-sm text-white placeholder:text-ice/30 outline-none transition focus:border-cobalt/60 focus:ring-2 focus:ring-cobalt/30"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-primary w-full disabled:opacity-70"
                  >
                    {status === "loading" ? "Sending..." : "Get my free proposal"}
                    {status !== "loading" && <ArrowRight size={16} />}
                  </button>
                  <p className="text-center text-xs text-ice/40">
                    No spam. No obligation. Just a clear plan to grow your business.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  placeholder,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-ice/55">
        {label}
        {required && <span className="text-sky"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-navy-900/60 px-4 py-3 text-sm text-white placeholder:text-ice/30 outline-none transition focus:border-cobalt/60 focus:ring-2 focus:ring-cobalt/30"
      />
    </div>
  );
}

function Select({
  name,
  label,
  options,
}: {
  name: string;
  label: string;
  options: string[];
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-ice/55">{label}</label>
      <select
        name={name}
        defaultValue=""
        className="w-full rounded-2xl border border-white/10 bg-navy-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cobalt/60 focus:ring-2 focus:ring-cobalt/30"
      >
        <option value="" disabled className="bg-navy-900">
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-navy-900">
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
