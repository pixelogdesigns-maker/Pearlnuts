import { site } from "@/config/site";

/** Link that opens WhatsApp with a ready-made message. Returns "" when no number is configured. */
export function whatsappLink(message = "Hi PearlNuts, I would like to know more about your products."): string {
  if (!site.whatsappEnabled) return "";
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
