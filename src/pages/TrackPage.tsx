import { CircleAlert, Copy, ExternalLink, MessageCircle, PackageSearch, Truck } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/common/Button";
import PageHeader from "@/components/common/PageHeader";
import { couriers, defaultCourierId, getCourier } from "@/config/couriers";
import type { CourierId } from "@/config/couriers";
import { site } from "@/config/site";
import { usePageTitle } from "@/hooks/usePageTitle";
import { cn } from "@/utils/format";
import { copyText, normaliseTrackingNumber, trackingNumberError } from "@/utils/tracking";
import { whatsappLink } from "@/utils/whatsapp";

interface Sent {
  courier: CourierId;
  number: string;
  /** null while it is not known, true or false once the copy has finished. */
  copied: boolean | null;
}

const steps = [
  "Choose the courier that is delivering your order.",
  "Type the tracking number from your receipt, SMS or message.",
  "We open the courier's own tracking page, and your number is copied so you can paste it there.",
];

/** Track Order: checks the number's format, then sends the customer to the courier's official tracking page. */
export default function TrackPage() {
  usePageTitle("Track Your Order");
  const uid = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [courierId, setCourierId] = useState<CourierId>(defaultCourierId);
  const [number, setNumber] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState<Sent | null>(null);

  const courier = getCourier(courierId);
  const canOpen = courier.trackUrl.startsWith("https://");
  const numberId = `${uid}-number`;

  const choose = (id: CourierId) => {
    setCourierId(id);
    setError("");
    setSent(null);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const message = trackingNumberError(courierId, number);
    setError(message);
    if (message) {
      setSent(null);
      inputRef.current?.focus();
      return;
    }
    const n = normaliseTrackingNumber(number);
    setNumber(n);

    if (!canOpen) {
      // No official tracking page is set up for this courier yet: offer a WhatsApp message instead. Nothing opens by itself.
      setSent({ courier: courierId, number: n, copied: null });
      return;
    }
    // Start the copy and open the page in the same click, so browsers allow both.
    const copying = copyText(n);
    window.open(courier.trackUrl, "_blank", "noopener,noreferrer");
    setSent({ courier: courierId, number: n, copied: null });
    const copied = await copying;
    setSent((s) => (s && s.number === n && s.courier === courierId ? { ...s, copied } : s));
  };

  const sentCourier = sent ? getCourier(sent.courier) : null;
  const sentCanOpen = Boolean(sentCourier?.trackUrl.startsWith("https://"));
  const helpLink = whatsappLink(
    sent && sentCourier && !sentCanOpen
      ? `Hi PearlNuts, please check my ${sentCourier.name} parcel. Tracking number: ${sent.number}`
      : "Hi PearlNuts, I need help tracking my order.",
  );

  return (
    <>
      <PageHeader compact title="Track Your Order" intro="Follow your parcel with the courier that is delivering it." crumbs={[{ label: "Home", to: "/" }, { label: "Track Order" }]} />

      <section className="container-x py-8 lg:py-10">
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.25fr_1fr]">
          <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
            <fieldset>
              <legend className="text-xl font-semibold text-forest">1. Choose the courier</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {couriers.map((c) => {
                  const active = c.id === courierId;
                  return (
                    <label key={c.id} className={cn("flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition", active ? "border-forest bg-forest/5" : "border-line hover:border-forest/50")}>
                      <input type="radio" name={`${uid}-courier`} value={c.id} checked={active} onChange={() => choose(c.id)} className="mt-1 h-4 w-4 accent-[#123d2c]" />
                      <span>
                        <span className="flex items-center gap-2 font-semibold">
                          <Truck className="h-5 w-5 text-gold-dark" aria-hidden="true" />
                          {c.name}
                        </span>
                        <span className="mt-1 block text-sm text-muted">{c.hint}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-6">
              <label htmlFor={numberId} className="text-xl font-semibold text-forest">
                2. Enter your tracking number
              </label>
              <input
                ref={inputRef}
                id={numberId}
                value={number}
                onChange={(e) => {
                  setNumber(e.target.value);
                  if (error) setError("");
                }}
                type="text"
                inputMode="text"
                autoCapitalize="characters"
                autoComplete="off"
                spellCheck={false}
                placeholder={courier.example}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${numberId}-error` : undefined}
                className={cn("mt-3 h-12 w-full rounded-xl border bg-white px-4 text-base tracking-wide outline-none transition focus:border-forest", error ? "border-berry" : "border-line")}
              />
              {error && (
                <p id={`${numberId}-error`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-berry">
                  <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  {error}
                </p>
              )}
            </div>

            <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">
              <PackageSearch className="h-5 w-5" aria-hidden="true" />
              {canOpen ? `Track on ${courier.name}` : "Check my parcel"}
            </Button>

            {!canOpen && (
              <p className="mt-3 text-sm text-muted">
                The {courier.name} tracking link is not set up on this site yet. We can check your parcel for you on WhatsApp.
              </p>
            )}

            <div aria-live="polite" className="mt-5 empty:hidden">
              {sent && sentCourier && sentCanOpen && (
                <div className="rounded-2xl bg-cream p-4 text-[0.95rem]">
                  <p className="flex items-start gap-2 font-semibold text-forest">
                    <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                    We opened the official {sentCourier.name} tracking page ({sentCourier.trackSite}) in a new tab.
                  </p>
                  <p className="mt-2 flex items-start gap-2 text-ink/85">
                    <Copy className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                    {sent.copied === true && (
                      <span>
                        Your number <strong className="tracking-wide">{sent.number}</strong> is copied. Paste it there.
                      </span>
                    )}
                    {sent.copied === false && (
                      <span>
                        Your browser did not copy the number. Type it on that page: <strong className="tracking-wide">{sent.number}</strong>
                      </span>
                    )}
                    {sent.copied === null && <span>Copying your number...</span>}
                  </p>
                  <p className="mt-2 text-ink/85">{sentCourier.afterOpen}</p>
                  <p className="mt-3 text-sm text-muted">
                    The page did not open?{" "}
                    <a href={sentCourier.trackUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline">
                      Open {sentCourier.trackSite}
                    </a>
                  </p>
                </div>
              )}
              {sent && sentCourier && !sentCanOpen && (
                <div className="rounded-2xl bg-cream p-4 text-[0.95rem]">
                  <p className="font-semibold text-forest">
                    Number received: <span className="tracking-wide">{sent.number}</span>
                  </p>
                  {site.whatsappEnabled ? (
                    <>
                      <p className="mt-2 text-ink/85">Send it to us on WhatsApp and we will tell you where your parcel is.</p>
                      <a href={helpLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex h-11 items-center gap-2 rounded-full bg-[#1fa855] px-5 text-sm font-semibold text-white">
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Send on WhatsApp
                      </a>
                    </>
                  ) : (
                    <p className="mt-2 text-ink/85">Please contact us with this number and we will check your parcel for you.</p>
                  )}
                </div>
              )}
            </div>
          </form>

          <aside className="space-y-5" aria-label="Help">
            <div className="rounded-3xl border border-line bg-white p-6 shadow-card">
              <h2 className="text-xl font-semibold text-forest">How it works</h2>
              <ol className="mt-4 space-y-3">
                {steps.map((s, i) => (
                  <li key={s} className="flex gap-3 text-[0.95rem] leading-relaxed">
                    <span aria-hidden="true" className="gold-gradient mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-forest-dark">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-3xl border border-line bg-white p-6 shadow-card">
              <h2 className="text-xl font-semibold text-forest">Need help?</h2>
              {/* TODO(client): confirm how the tracking number reaches the customer (WhatsApp, SMS or email). */}
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/85">
                Your tracking number comes from PearlNuts or the courier, on your receipt, SMS or message. Cannot find it? Tell us your name and order details.
              </p>
              {site.whatsappEnabled && (
                <a href={helpLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-11 items-center gap-2 rounded-full border-2 border-forest px-5 text-sm font-semibold text-forest transition hover:bg-forest hover:text-cream">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Ask on WhatsApp
                </a>
              )}
              <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                We only link to the courier's own website. We never ask you for a payment, a password or an OTP to track a parcel.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
