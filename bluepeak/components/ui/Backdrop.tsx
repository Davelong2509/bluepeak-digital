export function GlowOrb({
  className = "",
  color = "rgba(37,99,235,0.45)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute rounded-full blur-[120px] ${className}`}
      style={{ background: color }}
    />
  );
}

export function GridBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid mask-fade-b opacity-60" />
      <div className="absolute inset-x-0 top-0 h-[600px] bg-radial-blue" />
      <GlowOrb className="left-[-10%] top-[-8%] h-[420px] w-[420px] animate-float" />
      <GlowOrb
        className="right-[-8%] top-[20%] h-[380px] w-[380px] animate-float"
        color="rgba(56,189,248,0.35)"
      />
    </div>
  );
}
