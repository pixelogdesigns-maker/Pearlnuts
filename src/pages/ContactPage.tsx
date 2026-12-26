import { CircleAlert, CircleCheck, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { useId, useState } from "react";
import type { FormEvent } from "react";
import { ButtonAnchor } from "@/components/common/Button";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YoutubeIcon } from "@/components/common/BrandIcons";
import PageHeader from "@/components/common/PageHeader";
import { site } from "@/config/site";
import { usePageTitle } from "@/hooks/usePageTitle";
import { sendContactMessage } from "@/services/contactService";
import { NotConnectedError } from "@/services/wishApi";
import { cn, isEmail, isIndianMobile } from "@/utils/format";
import { whatsappLink } from "@/utils/whatsapp";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string; notConnected: boolean };

const socials = [
  { label: "YouTube", href: site.social.youtube, Icon: YoutubeIcon },
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
];

const inputClass = (invalid: boolean) => cn("w-full rounded-xl border bg-white px-4 text-base outline-none transition focus:border-forest", invalid ? "border-berry" : "border-line");

export default function ContactPage() {
  usePageTitle("Contact us");
  const uid = useId();
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof values, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const set = (k: keyof typeof values, v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const found: typeof errors = {};
    if (values.name.trim().length < 2) found.name = "Please enter your name.";
    if (!isEmail(values.email)) found.email = "Enter a valid email address.";
    if (values.phone.trim() && !isIndianMobile(values.phone)) found.phone = "Enter a 10-digit mobile number, or leave it empty.";
    if (values.message.trim().length < 5) found.message = "Please write a short message.";
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus({ kind: "sending" });
    try {
      await sendContactMessage({ ...values, name: values.name.trim(), email: values.email.trim(), message: values.message.trim() });
      setStatus({ kind: "done" });
      setValues({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      const notConnected = err instanceof NotConnectedError;
      setStatus({
        kind: "error",
        notConnected,
        message: notConnected ? "The contact form is not switched on yet, so your message has not been sent." : "Something went wrong and your message was not sent. Please try again.",
      });
    }
  };

  const id = (k: string) => `${uid}-${k}`;
  const err = (k: keyof typeof errors) =>
    errors[k] ? (
      <p id={`${id(k)}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-berry">
        <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof typeof errors) => ({ "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `${id(k)}-error` : undefined });

  return (
    <>
      <PageHeader title="Contact us" intro="Questions about an order or a product? We'd love to hear from you." crumbs={[{ label: "Home", to: "/" }, { label: "Contact Us" }]} />

      <div className="container-x grid gap-8 py-12 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:py-16">
        <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
          <h2 className="text-2xl font-semibold text-forest">Send us a message</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={id("name")} className="mb-1.5 block text-sm font-semibold">
                Your name
              </label>
              <input id={id("name")} type="text" autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)} className={cn(inputClass(Boolean(errors.name)), "h-12")} {...a11y("name")} />
              {err("name")}
            </div>
            <div>
              <label htmlFor={id("phone")} className="mb-1.5 block text-sm font-semibold">
                Mobile (optional)
              </label>
              <input id={id("phone")} type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)} className={cn(inputClass(Boolean(errors.phone)), "h-12")} {...a11y("phone")} />
              {err("phone")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={id("email")} className="mb-1.5 block text-sm font-semibold">
                Email
              </label>
              <input id={id("email")} type="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} className={cn(inputClass(Boolean(errors.email)), "h-12")} {...a11y("email")} />
              {err("email")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={id("message")} className="mb-1.5 block text-sm font-semibold">
                Message
              </label>
              <textarea id={id("message")} rows={5} value={values.message} onChange={(e) => set("message", e.target.value)} className={cn(inputClass(Boolean(errors.message)), "py-3")} {...a11y("message")} />
              {err("message")}
            </div>
          </div>

          <div aria-live="polite">
            {status.kind === "error" && (
              <div role="alert" className="mt-5 rounded-2xl border border-berry/40 bg-berry/5 p-4 text-sm text-berry">
                <p className="flex items-start gap-2 font-semibold">
                  <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  {status.message}
                </p>
                {status.notConnected && site.whatsappEnabled && (
                  <p className="mt-2 text-ink">
                    Please{" "}
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-bold text-forest underline underline-offset-4">
                      message us on WhatsApp
                    </a>{" "}
                    instead.
                  </p>
                )}
              </div>
            )}
            {status.kind === "done" && (
              <p className="mt-5 flex items-center gap-2 rounded-2xl bg-forest/8 p-4 font-semibold text-forest">
                <CircleCheck className="h-5 w-5" aria-hidden="true" />
                Thank you! We have received your message.
              </p>
            )}
          </div>

          <button type="submit" disabled={status.kind === "sending"} className="gold-gradient mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-8 text-base font-semibold text-forest-dark shadow-gold disabled:opacity-70 sm:w-auto">
            {status.kind === "sending" && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
            Send message
          </button>
        </form>

        <aside className="space-y-5">
          <div className="rounded-3xl bg-forest p-7 text-cream shadow-card">
            <h2 className="text-2xl font-semibold text-gold-light">Reach us directly</h2>
            <ul className="mt-5 space-y-4">
              {site.whatsappEnabled && (
                <li>
                  <a href={site.phoneHref} className="flex items-center gap-3 hover:text-gold-light">
                    <Phone className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    {site.whatsappDisplay}
                  </a>
                </li>
              )}
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-gold-light">
                    <Mail className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    {site.email}
                  </a>
                </li>
              )}
              <li className="flex items-center gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                {site.location}
              </li>
            </ul>
            {site.whatsappEnabled ? (
              <ButtonAnchor href={whatsappLink()} size="lg" className="mt-6 w-full !bg-[#1fa855] !bg-none !text-white">
                <WhatsAppIcon className="h-5 w-5" />
                Chat on WhatsApp
              </ButtonAnchor>
            ) : (
              <p className="mt-5 text-sm text-cream/70">WhatsApp chat will appear here once the number is added.</p>
            )}
          </div>

          <div className="rounded-3xl border border-line bg-white p-7">
            <h2 className="text-xl font-semibold text-forest">Follow us</h2>
            <ul className="mt-4 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-forest/30 text-forest transition hover:bg-forest hover:text-gold-light"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
