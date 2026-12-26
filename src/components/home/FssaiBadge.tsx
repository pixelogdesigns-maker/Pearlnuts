import fssaiLogo from "@/assets/brand/fssai-logo.webp";
import { fssai } from "@/config/site";

/**
 * The FSSAI registration, shown neatly on the home page: the FSSAI logo and the registration number.
 * Source: the Registration Certificate (only the logo and the number are used, no personal details).
 */
export default function FssaiBadge() {
  return (
    <section aria-label="Food safety registration" className="bg-cream py-9 sm:py-12">
      <div className="container-x">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-3xl border border-gold/50 bg-white px-6 py-6 text-center shadow-card sm:flex-row sm:gap-7 sm:px-9 sm:text-left">
          <img src={fssaiLogo} alt="FSSAI" width={300} height={148} loading="lazy" decoding="async" className="h-auto w-32 shrink-0 sm:w-36" />
          <span aria-hidden="true" className="hidden h-14 w-px bg-line sm:block" />
          <div>
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-gold-dark">Food safety registered</p>
            <p className="mt-1.5 text-base text-muted">
              {fssai.label}{" "}
              <strong className="block font-display text-2xl font-bold tracking-wide text-forest sm:inline sm:text-[1.7rem]">{fssai.registrationNumber}</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
