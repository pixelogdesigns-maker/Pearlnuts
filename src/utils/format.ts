export const formatINR = (n: number) => "₹" + n.toLocaleString("en-IN");

/** Whole-number percentage saved, or 0 when there is no real saving. */
export function discountPercent(price: number, compareAt?: number): number {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** Indian mobile number: 10 digits starting 6-9, with an optional +91 or 0 in front. */
export function isIndianMobile(v: string): boolean {
  const d = v.replace(/[\s-]/g, "").replace(/^(\+91|91|0)/, "");
  return /^[6-9]\d{9}$/.test(d);
}

export const isPincode = (v: string) => /^[1-9]\d{5}$/.test(v.trim());

/** 320 -> "320 sold", 1250 -> "1.2k sold". */
export function formatSold(n: number): string {
  if (n >= 1000) return `${(Math.floor(n / 100) / 10).toString().replace(/\.0$/, "")}k sold`;
  return `${n} sold`;
}
