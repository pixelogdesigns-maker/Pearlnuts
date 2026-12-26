import { Banknote, CircleAlert, CreditCard, Loader2, Lock, ShoppingBag } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ButtonLink } from "@/components/common/Button";
import PageHeader from "@/components/common/PageHeader";
import { Skeleton } from "@/components/common/Skeleton";
import StateMessage from "@/components/common/StateMessage";
import CartSummary from "@/components/cart/CartSummary";
import { delivery, deliveryZones, paymentOptions } from "@/config/commerce";
import { site } from "@/config/site";
import { useCart } from "@/hooks/useCart";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useToast } from "@/hooks/useToast";
import { placeOrder } from "@/services/orderService";
import { NotConnectedError } from "@/services/wishApi";
import type { CheckoutDetails, PaymentMethodId } from "@/types";
import { cn, formatINR, isEmail, isIndianMobile, isPincode } from "@/utils/format";
import { indiaStates } from "@/utils/indiaStates";
import { codShortfall, isCodAllowed, paymentAmounts, zoneForState, zoneRulesText } from "@/utils/pricing";
import { whatsappLink } from "@/utils/whatsapp";

type Errors = Partial<Record<keyof CheckoutDetails, string>>;

const empty: CheckoutDetails = {
  name: "",
  email: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  pincode: "",
  paymentMethod: "cod",
};

const fieldOrder: (keyof CheckoutDetails)[] = ["name", "phone", "email", "addressLine1", "city", "state", "pincode"];

function validate(d: CheckoutDetails): Errors {
  const e: Errors = {};
  if (d.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!isIndianMobile(d.phone)) e.phone = "Enter a 10-digit mobile number.";
  if (!isEmail(d.email)) e.email = "Enter a valid email address.";
  if (d.addressLine1.trim().length < 5) e.addressLine1 = "Please enter your house or street address.";
  if (d.city.trim().length < 2) e.city = "Please enter your city or town.";
  if (!d.state) e.state = "Please choose your state.";
  if (!isPincode(d.pincode)) e.pincode = "Enter a 6-digit PIN code.";
  return e;
}

function Field({ label, error, hint, children, id, className }: { label: string; error?: string; hint?: string; children: ReactNode; id: string; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-berry">
          <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass = (invalid: boolean) =>
  cn("h-12 w-full rounded-xl border bg-white px-4 text-base outline-none transition focus:border-forest", invalid ? "border-berry" : "border-line");

export default function CheckoutPage() {
  usePageTitle("Checkout");
  const uid = useId();
  const toast = useToast();
  const { lines, ready, subtotal, weightGrams } = useCart();
  const [details, setDetails] = useState<CheckoutDetails>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState<{ message: string; notConnected: boolean } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  // Cash on Delivery needs a minimum order: below it, Online Payment is the only choice.
  const codOk = isCodAllowed(subtotal);
  const method: PaymentMethodId = codOk ? details.paymentMethod : "online";
  // A state with no delivery prices yet (zone is undefined) cannot order: we never show a made-up charge.
  const zone = zoneForState(details.state);
  const amounts = zone ? paymentAmounts(subtotal, weightGrams, method, zone) : null;

  const id = (k: string) => `${uid}-${k}`;
  const set = <K extends keyof CheckoutDetails>(key: K, value: CheckoutDetails[K]) => {
    setDetails((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const common = (key: keyof CheckoutDetails) =>
    ({
      id: id(key),
      value: details[key] as string,
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": errors[key] ? `${id(key)}-error` : undefined,
      className: inputClass(Boolean(errors[key])),
    }) as const;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setOrderError(null);
    const found = validate(details);
    setErrors(found);
    const first = fieldOrder.find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(first))}`)?.focus();
      return;
    }
    if (!amounts) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id("state"))}`)?.focus();
      return;
    }
    setSubmitting(true);
    try {
      const result = await placeOrder({ lines, details: { ...details, paymentMethod: method }, amounts });
      // Only a real hand-off from the store may move the visitor on. Nothing is confirmed here.
      window.location.assign(result.redirectUrl);
    } catch (err) {
      const notConnected = err instanceof NotConnectedError;
      // Both choices now start with an online payment (the full bill, or the Cash on Delivery advance).
      const message = notConnected
        ? "Online payment is not available yet, because the store is not connected. Nothing has been ordered or charged."
        : "We couldn't start your payment. Nothing has been charged. Please try again in a moment.";
      setOrderError({ message, notConnected });
      toast.error(notConnected ? "Ordering isn't switched on yet. Nothing was ordered or charged." : "We couldn't place your order. Nothing was charged.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader title="Checkout" crumbs={[{ label: "Home", to: "/" }, { label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
      <div className="container-x py-8 lg:py-12">
        {!ready ? (
          <div className="grid gap-8 lg:grid-cols-[1fr_24rem]">
            <Skeleton className="h-[34rem] w-full rounded-3xl" />
            <Skeleton className="h-96 w-full rounded-3xl" />
          </div>
        ) : lines.length === 0 ? (
          <StateMessage icon={ShoppingBag} title="Your cart is empty" actions={<ButtonLink to="/shop">Start shopping</ButtonLink>}>
            Add something to your cart before checking out.
          </StateMessage>
        ) : (
          <form ref={formRef} onSubmit={submit} noValidate className="grid items-start gap-8 lg:grid-cols-[1fr_24rem]">
            <div className="space-y-6">
              <section aria-labelledby={id("contact")} className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
                <h2 id={id("contact")} className="text-2xl font-semibold text-forest">
                  Contact details
                </h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <Field id={id("name")} label="Full name" error={errors.name} className="sm:col-span-2">
                    <input {...common("name")} type="text" autoComplete="name" onChange={(e) => set("name", e.target.value)} />
                  </Field>
                  <Field id={id("phone")} label="Mobile number" error={errors.phone} hint="We may call or message about your delivery.">
                    <input {...common("phone")} type="tel" inputMode="tel" autoComplete="tel" onChange={(e) => set("phone", e.target.value)} />
                  </Field>
                  <Field id={id("email")} label="Email" error={errors.email}>
                    <input {...common("email")} type="email" autoComplete="email" onChange={(e) => set("email", e.target.value)} />
                  </Field>
                </div>
              </section>

              <section aria-labelledby={id("address")} className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
                <h2 id={id("address")} className="text-2xl font-semibold text-forest">
                  Delivery address
                </h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <Field id={id("addressLine1")} label="House no., street" error={errors.addressLine1} className="sm:col-span-2">
                    <input {...common("addressLine1")} type="text" autoComplete="address-line1" onChange={(e) => set("addressLine1", e.target.value)} />
                  </Field>
                  <Field id={id("addressLine2")} label="Area, landmark (optional)" className="sm:col-span-2">
                    <input {...common("addressLine2")} type="text" autoComplete="address-line2" onChange={(e) => set("addressLine2", e.target.value)} />
                  </Field>
                  <Field id={id("city")} label="City / town" error={errors.city}>
                    <input {...common("city")} type="text" autoComplete="address-level2" onChange={(e) => set("city", e.target.value)} />
                  </Field>
                  <Field id={id("pincode")} label="PIN code" error={errors.pincode}>
                    <input {...common("pincode")} type="text" inputMode="numeric" maxLength={6} autoComplete="postal-code" onChange={(e) => set("pincode", e.target.value.replace(/\D/g, ""))} />
                  </Field>
                  <Field id={id("state")} label="State" error={errors.state} className="sm:col-span-2">
                    <select {...common("state")} autoComplete="address-level1" onChange={(e) => set("state", e.target.value)}>
                      <option value="">Select your state</option>
                      {indiaStates.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
              </section>

              <section aria-labelledby={id("delivery")} className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
                <h2 id={id("delivery")} className="text-2xl font-semibold text-forest">
                  Delivery
                </h2>
                <div className="mt-3 space-y-1.5 text-[0.95rem] leading-relaxed text-muted" data-testid="delivery-rules">
                  {delivery.freeDeliveryEnabled && <p>Free delivery on orders above {formatINR(delivery.freeAbove)}.</p>}
                  {deliveryZones.map((z) => (
                    <p key={z.name}>{zoneRulesText(z)}</p>
                  ))}
                  <p>Delivery timelines will be confirmed by the store before you pay.</p>
                </div>
              </section>

              <fieldset className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
                <legend className="sr-only">Payment method</legend>
                <h2 className="text-2xl font-semibold text-forest" aria-hidden="true">
                  Payment method
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {paymentOptions
                    .filter((o) => o.id !== "cod" || delivery.codAvailable)
                    .map((o) => {
                      const active = method === o.id;
                      const blocked = o.id === "cod" && !codOk;
                      const Icon = o.id === "cod" ? Banknote : CreditCard;
                      return (
                        <label key={o.id} className={cn("flex items-start gap-3 rounded-2xl border-2 p-4 transition", blocked ? "cursor-not-allowed border-line bg-cream/60 opacity-80" : "cursor-pointer", !blocked && (active ? "border-forest bg-forest/5" : "border-line hover:border-forest/50"))}>
                          <input type="radio" name="payment" value={o.id} checked={active} disabled={blocked} data-testid={`pay-${o.id}`} onChange={() => set("paymentMethod", o.id as PaymentMethodId)} className="mt-1 h-4 w-4 accent-[#123d2c]" />
                          <span>
                            <span className="flex items-center gap-2 font-semibold">
                              <Icon className="h-5 w-5 text-gold-dark" aria-hidden="true" />
                              {o.label}
                            </span>
                            <span className="mt-1 block text-sm text-muted">{o.hint}</span>
                            {blocked && (
                              <span className="mt-1.5 block text-sm font-semibold text-berry" data-testid="cod-min-notice">
                                Add {formatINR(codShortfall(subtotal))} more to use Cash on Delivery, or pay online.
                              </span>
                            )}
                          </span>
                        </label>
                      );
                    })}
                </div>
                <p className="mt-4 flex items-start gap-2 text-sm text-muted">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  {method === "online" || !amounts
                    ? "You will pay securely online. Your card, UPI or bank details are never stored on this website."
                    : `You pay the ${formatINR(amounts.payNow)} advance online now (UPI, card or net banking, never stored on this website). The advance is taken off your bill, so keep ${formatINR(amounts.payOnDelivery)} in cash ready when your order arrives.`}
                </p>
              </fieldset>
            </div>

            <aside aria-label="Order summary" className="space-y-4 lg:sticky lg:top-28">
              <CartSummary subtotal={subtotal} weightGrams={weightGrams} context="checkout" paymentMethod={method} state={details.state}>
                <ul className="mb-5 space-y-2 border-b border-line pb-5 text-sm">
                  {lines.map((l) => (
                    <li key={l.key} className="flex justify-between gap-3">
                      <span className="min-w-0">
                        {l.name} <span className="text-muted">({l.variant}) × {l.qty}</span>
                      </span>
                      <span className="shrink-0 font-semibold">{formatINR(l.unitPrice * l.qty)}</span>
                    </li>
                  ))}
                </ul>

                {orderError && (
                  <div role="alert" className="mb-4 rounded-2xl border border-berry/40 bg-berry/5 p-4 text-sm text-berry">
                    <p className="flex items-start gap-2 font-semibold">
                      <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      {orderError.message}
                    </p>
                    {orderError.notConnected && site.whatsappEnabled && (
                      <p className="mt-2 text-ink">
                        You can still{" "}
                        <a href={whatsappLink("Hi PearlNuts, I would like to place an order.")} target="_blank" rel="noopener noreferrer" className="font-bold text-forest underline underline-offset-4">
                          order on WhatsApp
                        </a>
                        .
                      </p>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || !amounts}
                  className="gold-gradient inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-5 text-base font-semibold text-forest-dark shadow-gold transition hover:brightness-105 disabled:opacity-70"
                >
                  {submitting ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <Lock className="h-4 w-4" aria-hidden="true" />}
                  {submitting ? "Opening payment..." : method === "online" || !amounts ? "Continue to Payment" : `Pay ${formatINR(amounts.payNow)} Advance & Place Order`}
                </button>
                <p className="mt-3 text-center text-xs text-muted">
                  By placing your order you agree to our{" "}
                  <Link to="/policies/terms" className="underline">
                    Terms &amp; Conditions
                  </Link>
                  .
                </p>
              </CartSummary>
            </aside>
          </form>
        )}
      </div>
    </>
  );
}
