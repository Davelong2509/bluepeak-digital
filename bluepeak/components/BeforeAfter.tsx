"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

export function BeforeAfter({
  before,
  after,
  accent = "#3B82F6",
}: {
  before: string;
  after: string;
  accent?: string;
}) {
  const [pos, setPos] = useState(52);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(2, Math.min(98, pct)));
  }, []);

  return (
    <div
      ref={ref}
      className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-3xl border border-white/10"
      onPointerDown={(e) => {
        dragging.current = true;
        update(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerLeave={() => (dragging.current = false)}
    >
      {/* after (full) */}
      <Image src={after} alt="After" fill className="object-cover" sizes="100vw" />
      <span className="absolute right-4 top-4 rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-white backdrop-blur">
        After
      </span>

      {/* before (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${pos}%` }}
      >
        <div className="relative h-full" style={{ width: ref.current?.offsetWidth ?? "100%" }}>
          <Image src={before} alt="Before" fill className="object-cover" sizes="100vw" />
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          Before
        </span>
      </div>

      {/* handle */}
      <div
        className="absolute top-0 z-10 flex h-full w-0.5 cursor-ew-resize items-center justify-center"
        style={{ left: `${pos}%`, background: accent, transform: "translateX(-50%)" }}
      >
        <span
          className="grid h-11 w-11 place-items-center rounded-full border-2 text-white shadow-lg"
          style={{ background: "rgba(10,17,36,0.85)", borderColor: accent }}
        >
          <MoveHorizontal size={18} />
        </span>
      </div>
    </div>
  );
}
