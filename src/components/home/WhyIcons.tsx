import type { ReactNode } from "react";

/**
 * The four icons of the "Why choose PearlNuts?" cards. They are the same Lucide drawings as before
 * (Gem, ShieldCheck, Sprout, BadgeCheck) with the parts split into separate paths, so each one can move on its own.
 * The drawing area is a little larger than the 24 x 24 icon (viewBox -6 -6 36 36), and the svg is scaled up by the same
 * amount, so the icon looks exactly as big as before and the sparkles have room around the gem.
 * The animations live in WhyChoose.css and start when the parent `.why-icon` gets the class `is-playing`.
 */
function IconFrame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="-6 -6 36 36" className="h-12 w-12 overflow-visible" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

/** A small four-point star, centred on 0,0. */
const SPARKLE = "M0-3C.35-.9.9-.35 3 0 .9.35.35.9 0 3-.35.9-.9.35-3 0-.9-.35-.35-.9 0-3Z";

/** Premium Quality: the diamond, with three small sparkles that twinkle around it. */
export function GemIcon() {
  return (
    <svg viewBox="-6 -6 36 36" className="why-gem-svg h-12 w-12 overflow-visible" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <g className="why-gem-body">
        <path d="M10.5 3 8 9l4 13 4-13-2.5-6" />
        <path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" />
        <path d="M2 9h20" />
      </g>
      <g transform="translate(20.6 2.4) scale(1.5)">
        <path className="why-sparkle why-sparkle-1" d={SPARKLE} fill="currentColor" stroke="none" />
      </g>
      <g transform="translate(3.2 2.8) scale(1.05)">
        <path className="why-sparkle why-sparkle-2" d={SPARKLE} fill="currentColor" stroke="none" />
      </g>
      <g transform="translate(21.8 17.6) scale(0.9)">
        <path className="why-sparkle why-sparkle-3" d={SPARKLE} fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

/** Hygienically Packed: the shield; the tick draws itself inside it. */
export function ShieldIcon() {
  return (
    <IconFrame>
      <path className="why-shield-body" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path className="why-draw-path why-tick" pathLength={1} d="m9 12 2 2 4-4" />
    </IconFrame>
  );
}

/** 100% Natural: the sprout. The stem and right leaf grow upward from the ground, then the left leaf opens. */
export function SproutIcon() {
  return (
    <IconFrame>
      <path className="why-draw-path why-stem" pathLength={1} d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />
      <path className="why-leaf" d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" />
      <path d="M5 21h14" />
    </IconFrame>
  );
}

/** Carefully Selected: the seal. The scalloped edge turns once while the tick stays upright and draws itself. */
export function SealIcon() {
  return (
    <IconFrame>
      <path className="why-seal-ring" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <path className="why-draw-path why-tick" pathLength={1} d="m16 9-5.5 5.5L8 12" />
    </IconFrame>
  );
}
