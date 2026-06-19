import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="relative grid h-9 w-9 place-items-center">
        <svg viewBox="0 0 40 40" fill="none" className="h-9 w-9">
          <defs>
            <linearGradient id="bp-grad" x1="4" y1="36" x2="36" y2="4" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1D4ED8" />
              <stop offset="0.55" stopColor="#3B82F6" />
              <stop offset="1" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="38" height="38" rx="11" fill="#0A1124" stroke="url(#bp-grad)" strokeWidth="1.4" />
          <path d="M9 27L17 14L22 21L26 16L31 27H9Z" fill="url(#bp-grad)" />
          <circle cx="27.5" cy="12.5" r="2.4" fill="#38BDF8" />
        </svg>
      </span>
      <span className="text-[1.05rem] font-semibold tracking-tight text-white">
        BluePeak<span className="text-sky"> Digital</span>
      </span>
    </div>
  );
}
