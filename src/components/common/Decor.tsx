import { useId } from "react";
import { cn } from "@/utils/format";

/** Decorative leaves and coins. Pure illustration, no data. */

function Leaf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 70" aria-hidden="true" className={className}>
      <path d="M2,64 C0,26 34,2 86,2 C86,40 56,68 2,64Z" fill="currentColor" />
      <path d="M4,62 C26,44 50,26 80,8" fill="none" stroke="#000" strokeOpacity=".25" strokeWidth="1.4" />
    </svg>
  );
}

/** A cluster of leaves for the corner of a dark section. Place inside a `relative overflow-hidden` parent. */
export function LeafCorner({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute", className)}>
      <Leaf className="absolute h-24 w-28 rotate-[24deg] text-forest-light/80" />
      <Leaf className="absolute left-10 top-6 h-20 w-24 -rotate-[14deg] text-[#2c7a50]/70" />
      <Leaf className="absolute left-2 top-16 h-16 w-20 rotate-[58deg] text-[#17503a]/90" />
    </div>
  );
}

export function GoldCoin({ className }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}c`} cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#fff1a8" />
          <stop offset=".55" stopColor="#f0b823" />
          <stop offset="1" stopColor="#a96e04" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill={`url(#${uid}c)`} stroke="#b97d0a" strokeWidth="2" />
      <circle cx="50" cy="50" r="37" fill="none" stroke="#fff4b8" strokeOpacity=".7" strokeWidth="1.5" />
      <rect x="34" y="38" width="32" height="26" rx="2" fill="none" stroke="#a46a05" strokeWidth="2.2" />
      <path d="M34 47h32M50 38v26" stroke="#a46a05" strokeWidth="2.2" />
      <path d="M50 38c-6-8-14-3-9 0M50 38c6-8 14-3 9 0" fill="none" stroke="#a46a05" strokeWidth="2" />
    </svg>
  );
}

export function SilverCoin({ className }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}s`} cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#cfd3d8" />
          <stop offset="1" stopColor="#7b828b" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill={`url(#${uid}s)`} stroke="#8a9099" strokeWidth="2" />
      <circle cx="50" cy="50" r="36" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="12" fill="none" stroke="#7b828b" strokeWidth="2" />
    </svg>
  );
}

/** A row of small pearls, echoing the pearl in the PearlNuts name. */
export function Pearls({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("inline-flex gap-1", className)}>
      {[0, 1, 2].map((i) => (
        <i key={i} className="h-1.5 w-1.5 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#d9a928)]" />
      ))}
    </span>
  );
}
