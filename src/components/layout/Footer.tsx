import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YoutubeIcon } from "@/components/common/BrandIcons";
import { LeafCorner } from "@/components/common/Decor";
import Logo from "@/components/common/Logo";
import { fssai, site } from "@/config/site";
import { whatsappLink } from "@/utils/whatsapp";

const heading = "font-sans text-[0.72rem] font-bold uppercase tracking-[0.18em] text-gold-light";
const linkClass = "text-[0.95rem] text-cream/80 transition hover:text-gold-light";

/** The round icons under the logo. WhatsApp sits right after Facebook and only shows when a WhatsApp number is set. */
const socials = [
  { label: "YouTube", href: site.social.youtube, Icon: YoutubeIcon },
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
  ...(site.whatsappEnabled ? [{ label: "WhatsApp", href: whatsappLink(), Icon: WhatsAppIcon }] : []),
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-dark text-cream">
      <LeafCorner className="-bottom-2 -left-4 hidden rotate-180 scale-125 opacity-50 sm:block" />
      <div className="container-x relative grid gap-10 pb-10 pt-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.3fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" aria-label="PearlNuts home">
            <Logo variant="full" className="h-auto w-24 sm:w-28" />
          </Link>
          <p className="mt-5 max-w-xs leading-relaxed text-cream/80">
            Premium quality dry fruits, nuts and seeds, carefully selected, hygienically packed and delivered all over India.
          </p>
          <p className="mt-3 font-display text-lg italic text-gold-light">{site.footerTagline}</p>
          <div className="mt-5 flex gap-2.5">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 text-gold-light transition hover:bg-gold hover:text-forest-dark"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h2 className={heading}>Quick links</h2>
          <ul className="mt-4 space-y-2.5">
            <li><Link className={linkClass} to="/">Home</Link></li>
            <li><Link className={linkClass} to="/shop">Buy Now</Link></li>
            <li><Link className={linkClass} to="/combos">Must Try Combos</Link></li>
            <li><Link className={linkClass} to="/lucky-draw">Lucky Draw</Link></li>
            <li><Link className={linkClass} to="/about">About Us</Link></li>
          </ul>
        </nav>

        <nav aria-label="Product categories">
          <h2 className={heading}>Categories</h2>
          <ul className="mt-4 space-y-2.5">
            <li><Link className={linkClass} to="/shop/nuts">Nuts</Link></li>
            <li><Link className={linkClass} to="/shop/dry-fruits">Dry Fruits</Link></li>
            <li><Link className={linkClass} to="/shop/seeds">Seeds</Link></li>
            <li><Link className={linkClass} to="/combos">Combos</Link></li>
          </ul>
        </nav>

        <nav aria-label="Customer support">
          <h2 className={heading}>Customer support</h2>
          <ul className="mt-4 space-y-2.5">
            <li><Link className={linkClass} to="/contact">Contact Us</Link></li>
            <li><Link className={linkClass} to="/track">Track Order</Link></li>
            <li><Link className={linkClass} to="/cart">My Cart</Link></li>
            <li><Link className={linkClass} to="/policies/shipping">Shipping Policy</Link></li>
            <li><Link className={linkClass} to="/policies/returns">Refund Policy</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Contact us</h2>
          <ul className="mt-4 space-y-3 text-[0.95rem] text-cream/80">
            {site.whatsappEnabled && (
              <>
                <li>
                  <a href={site.phoneHref} className="flex items-center gap-3 hover:text-gold-light">
                    <Phone className="h-[1.1rem] w-[1.1rem] shrink-0 text-gold" aria-hidden="true" />
                    {site.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold-light">
                    <WhatsAppIcon className="h-[1.1rem] w-[1.1rem] shrink-0 text-gold" />
                    Chat on WhatsApp
                  </a>
                </li>
              </>
            )}
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-gold-light">
                  <Mail className="h-[1.1rem] w-[1.1rem] shrink-0 text-gold" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
            )}
            <li className="flex items-center gap-3">
              <MapPin className="h-[1.1rem] w-[1.1rem] shrink-0 text-gold" aria-hidden="true" />
              {site.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-gold/20">
        <div className="container-x flex flex-col gap-3 py-5 pb-24 text-[0.82rem] text-cream/70 sm:flex-row sm:items-center sm:justify-between sm:pb-5 sm:!pr-24">
          <p>
            © {new Date().getFullYear()} PearlNuts. All rights reserved.
            <span className="mt-1 block sm:ml-4 sm:mt-0 sm:inline">
              {fssai.label} {fssai.registrationNumber}
            </span>
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li><Link to="/policies/privacy" className="hover:text-gold-light">Privacy Policy</Link></li>
            <li><Link to="/policies/terms" className="hover:text-gold-light">Terms &amp; Conditions</Link></li>
            <li><Link to="/policies/returns" className="hover:text-gold-light">Refund Policy</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
