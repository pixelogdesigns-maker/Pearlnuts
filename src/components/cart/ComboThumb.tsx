import { Gift } from "lucide-react";

/** Small stand-in picture for a combo line in the cart. */
export default function ComboThumb() {
  return (
    <span className="flex h-full w-full flex-col items-center justify-center gap-1 rounded-xl border border-gold/50 text-gold-light">
      <Gift className="h-8 w-8" strokeWidth={1.5} aria-hidden="true" />
      <span className="text-[0.62rem] font-bold uppercase tracking-[0.14em]">Combo</span>
    </span>
  );
}
