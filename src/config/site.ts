/**
 * Business settings in one place. Anything marked TODO(client) needs a decision or real data from PearlNuts.
 * Values that come from the environment live in .env (see .env.example).
 */

const digits = (value: string | undefined) => (value ?? "").replace(/\D/g, "");

/** wa.me needs the country code and digits only. Empty means "not configured": the WhatsApp UI hides itself. */
const whatsappNumber = digits(import.meta.env.VITE_WHATSAPP_NUMBER);

/** 918870011190 -> "88700 11190" for Indian numbers, otherwise the digits as given. */
function displayNumber(n: string): string {
  if (n.length === 12 && n.startsWith("91")) return `${n.slice(2, 7)} ${n.slice(7)}`;
  return n;
}

export const site = {
  name: "PearlNuts",
  tagline: "Premium Dry Fruits & Nuts",
  footerTagline: "Eat Healthy. Live Healthy.",
  whatsappNumber,
  whatsappDisplay: displayNumber(whatsappNumber),
  whatsappEnabled: whatsappNumber.length >= 10,
  phoneHref: whatsappNumber ? `tel:+${whatsappNumber}` : "",
  email: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) ?? "",
  location: "India",
  /** TODO(client): add the real profile links. "#" links are shown but go nowhere. */
  social: {
    youtube: "#",
    instagram: "#",
    facebook: "#",
  },
} as const;

/** Food safety registration shown on the home page and in the footer. From the FSSAI Registration Certificate (issued 16-12-2026). */
export const fssai = {
  /** It is a Registration (not a Licence) number, so the label says "Reg. No.". */
  registrationNumber: "22426595000720",
  label: "FSSAI Reg. No.",
} as const;

export const nav = {
  main: [
    { label: "Home", to: "/" },
    { label: "Buy Now", to: "/shop" },
    { label: "Must Try Combos", to: "/combos" },
    { label: "Best Sellers", to: "/shop?sort=popular" },
    { label: "Lucky Draw", to: "/lucky-draw" },
    { label: "About Us", to: "/about" },
    { label: "Contact Us", to: "/contact" },
  ],
} as const;
