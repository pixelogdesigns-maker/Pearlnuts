/** A pack or parcel weight label as grams: "250g" -> 250, "1kg" -> 1000, "1.4kg" -> 1400. Unknown text gives 0. */
export function parseGrams(label: string): number {
  const m = /^\s*(\d+(?:\.\d+)?)\s*(kg|g)\s*$/i.exec(label);
  if (!m) return 0;
  const n = parseFloat(m[1]);
  return Math.round(m[2].toLowerCase() === "kg" ? n * 1000 : n);
}

/** Grams as a short label: 900 -> "900 g", 1500 -> "1.5 kg", 2000 -> "2 kg". */
export function formatWeight(grams: number): string {
  if (grams < 1000) return `${grams} g`;
  return `${Number((grams / 1000).toFixed(2))} kg`;
}
