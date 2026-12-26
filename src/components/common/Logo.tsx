import fullLogo from "@/assets/brand/pearlnuts-logo.webp";
import wordmarkLogo from "@/assets/brand/pearlnuts-logo-wordmark.webp";
import { cn } from "@/utils/format";

/**
 * The supplied PearlNuts logo (cream letters with a gold outline), so it needs a DARK background.
 * "wordmark" is the logo without the tagline line, for the header where the tagline would be too small to read.
 * "full" is the complete logo with "Premium Dry Fruits & Nuts".
 * Source files: src/assets/brand/. Both were made from the transparent PNG the client sent.
 */
export default function Logo({ variant = "wordmark", className }: { variant?: "wordmark" | "full"; className?: string }) {
  const wordmark = variant === "wordmark";
  return (
    <img
      src={wordmark ? wordmarkLogo : fullLogo}
      width={wordmark ? 420 : 640}
      height={wordmark ? 270 : 464}
      alt="PearlNuts"
      decoding="async"
      draggable={false}
      className={cn("block max-w-none select-none", className)}
    />
  );
}
