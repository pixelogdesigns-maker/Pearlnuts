import { useId } from "react";
import type { ReactElement } from "react";
import type { ArtLayer, ArtShape, ArtSpec } from "@/types";

/**
 * Placeholder product art: a wooden bowl heaped with the product, drawn in SVG.
 * It is sharp at any size and weighs almost nothing. Replace with real photos by setting `image` on a product.
 */

type Draw = (fill: string, edge: string) => ReactElement;

const SHAPES: Record<ArtShape, { draw: Draw; size: number }> = {
  almond: {
    size: 1,
    draw: (f, e) => (
      <g>
        <path d="M0,-11 C6,-6 8,4 0,11 C-8,4 -6,-6 0,-11Z" fill={f} stroke={e} strokeWidth="1" />
        <path d="M-1.6,-7 C1.4,-2 1.4,3 -1.6,7" fill="none" stroke={e} strokeOpacity=".4" strokeWidth=".9" />
      </g>
    ),
  },
  cashew: {
    size: 1,
    draw: (f, e) => (
      <g>
        <path
          d="M-10,-1 C-11,-8 -2,-11 5,-8 C11,-5 11,2 6,7 C3,10 -1,9 0,6 C1,3 5,2 4,-1 C3,-4 -2,-4 -5,-1 C-7,1 -9,2 -10,-1Z"
          fill={f}
          stroke={e}
          strokeWidth="1"
        />
        <path d="M-6,-6 C-2,-8 3,-7 6,-4" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1" />
      </g>
    ),
  },
  "pista-shell": {
    size: 1,
    draw: (f, e) => (
      <g>
        <ellipse rx="6.5" ry="9" fill={f} stroke={e} strokeWidth="1" />
        <path d="M-4,-6 C-2,-9.5 2,-9.5 4,-6 C3,-1.5 -3,-1.5 -4,-6Z" fill="#9cbf45" stroke="#6f9a2b" strokeWidth=".6" />
      </g>
    ),
  },
  pista: {
    size: 0.9,
    draw: (f, e) => (
      <g>
        <ellipse rx="5" ry="7.5" fill={f} stroke={e} strokeWidth="1" />
        <ellipse cx="-1.4" cy="-2.4" rx="1.6" ry="3" fill="#fff" opacity=".3" />
      </g>
    ),
  },
  walnut: {
    size: 1.1,
    draw: (f, e) => (
      <g>
        <circle r="9" fill={f} stroke={e} strokeWidth="1" />
        <path d="M-9,0 C-4,-4 4,4 9,0" fill="none" stroke={e} strokeWidth=".9" />
        <path d="M0,-9 C-3,-3 3,3 0,9" fill="none" stroke={e} strokeWidth=".9" />
      </g>
    ),
  },
  raisin: {
    size: 0.85,
    draw: (f, e) => (
      <g>
        <ellipse rx="6.5" ry="5" fill={f} stroke={e} strokeWidth=".9" />
        <path d="M-4,-1 C-1,-3 1,0 4,-2" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth=".8" />
      </g>
    ),
  },
  date: {
    size: 1,
    draw: (f, e) => (
      <g>
        <ellipse rx="9" ry="5.2" fill={f} stroke={e} strokeWidth="1" />
        <ellipse cx="-2.5" cy="-1.8" rx="4" ry="1.2" fill="#fff" opacity=".25" />
      </g>
    ),
  },
  fig: {
    size: 1,
    draw: (f, e) => (
      <g>
        <circle r="8" fill={f} stroke={e} strokeWidth="1" />
        <circle r="3.4" fill={e} opacity=".35" />
        <circle r="1.6" fill={e} opacity=".6" />
      </g>
    ),
  },
  "seed-oval": {
    size: 1,
    draw: (f, e) => (
      <g>
        <ellipse rx="4.2" ry="2.6" fill={f} stroke={e} strokeWidth=".6" />
        <ellipse cx="-1" cy="-.8" rx="1.6" ry=".7" fill="#fff" opacity=".3" />
      </g>
    ),
  },
  "seed-tiny": {
    size: 1,
    draw: (f, e) => <ellipse rx="2.3" ry="1.5" fill={f} stroke={e} strokeWidth=".4" />,
  },
  "seed-flat": {
    size: 1,
    draw: (f, e) => (
      <g>
        <path d="M0,-6.5 C4,-4 5,3 0,6.5 C-5,3 -4,-4 0,-6.5Z" fill={f} stroke={e} strokeWidth=".7" />
        <path d="M0,-4 L0,4" stroke={e} strokeOpacity=".35" strokeWidth=".6" />
      </g>
    ),
  },
  sunflower: {
    size: 1,
    draw: (f, e) => (
      <g>
        <path d="M0,-7.5 C4.5,-4 5,3 0,7.5 C-5,3 -4.5,-4 0,-7.5Z" fill={f} stroke={e} strokeWidth=".7" />
        <path d="M-1.4,-5 L-1,5 M1.4,-5 L1,5" stroke={e} strokeOpacity=".55" strokeWidth=".7" />
      </g>
    ),
  },
};

// Small seeded random generator, so every bowl looks the same on the server and in the browser.
function hashSeed(str: string): number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  h = Math.imul(h ^ (h >>> 16), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^= h >>> 16) >>> 0;
}

function mulberry32(a: number): () => number {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Piece {
  x: number;
  y: number;
  rot: number;
  s: number;
  layer: ArtLayer;
}

export default function ProductBowl({
  art,
  seed,
  className,
  label,
  density = 1,
}: {
  art: ArtSpec;
  seed: string;
  className?: string;
  label?: string;
  /** Lower for tiny bowls (for example 0.5 inside combo boards). */
  density?: number;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const rand = mulberry32(hashSeed(seed));
  // Fuller than the raw count suggests, because pieces overlap. Capped to keep the page light.
  const count = Math.min(300, Math.max(14, Math.round((art.count ?? 46) * density * 1.7)));
  const scale = art.scale ?? 1;
  const totalShare = art.layers.reduce((sum, l) => sum + (l.share ?? 1), 0);

  const pieces: Piece[] = [];
  for (let i = 0; i < count; i++) {
    let pick = rand() * totalShare;
    let layer = art.layers[0];
    for (const l of art.layers) {
      pick -= l.share ?? 1;
      if (pick <= 0) {
        layer = l;
        break;
      }
    }
    // A dome of product: u is the position across the bowl, the piece sits between the top of the dome and the bowl floor.
    const u = (rand() * 2 - 1) * 0.9;
    const round = Math.sqrt(1 - u * u);
    const top = 68 - 40 * Math.pow(round, 1.1);
    const floor = 70 + 17 * round;
    const y = top + (floor - top) * Math.pow(rand(), 0.85);
    pieces.push({
      x: 100 + u * 76,
      y,
      rot: rand() * 360,
      s: scale * (0.85 + rand() * 0.3) * SHAPES[layer.shape].size,
      layer,
    });
  }
  pieces.sort((a, b) => a.y - b.y);

  const wood = `${uid}wood`;
  const inner = `${uid}inner`;

  return (
    <svg
      className={className}
      viewBox="0 0 200 140"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id={wood} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bd7a3f" />
          <stop offset="1" stopColor="#7a4521" />
        </linearGradient>
        <radialGradient id={inner} cx=".5" cy=".4" r=".7">
          <stop offset="0" stopColor="#7d4a24" />
          <stop offset="1" stopColor="#4d2a12" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="124" rx="80" ry="9" fill="#000" opacity=".16" />
      {/* inside of the bowl */}
      <ellipse cx="100" cy="70" rx="80" ry="22" fill={`url(#${inner})`} stroke="#d39a5c" strokeWidth="2.5" />
      {/* the heap */}
      {pieces.map((p, i) => (
        <g key={i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.rot.toFixed(0)}) scale(${p.s.toFixed(2)})`}>
          {SHAPES[p.layer.shape].draw(p.layer.fill, p.layer.edge)}
        </g>
      ))}
      {/* front of the bowl */}
      <path
        d="M20,70 A80,22 0 0 0 180,70 C176,104 150,125 100,125 C50,125 24,104 20,70Z"
        fill={`url(#${wood})`}
      />
      <path d="M20,70 A80,22 0 0 0 180,70" fill="none" stroke="#e0aa6c" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M44,100 C70,112 130,112 156,100" fill="none" stroke="#fff" strokeOpacity=".12" strokeWidth="2" />
      <path d="M52,92 C76,102 124,102 148,92" fill="none" stroke="#000" strokeOpacity=".1" strokeWidth="1.5" />
    </svg>
  );
}
