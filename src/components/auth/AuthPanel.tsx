import { CircleAlert, Eye, EyeOff, Loader2 } from "lucide-react";
import { useId, useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/common/Button";
import { site } from "@/config/site";
import { signIn, signUp } from "@/services/authService";
import { NotConnectedError } from "@/services/wishApi";
import { cn, isEmail, isIndianMobile } from "@/utils/format";
import { whatsappLink } from "@/utils/whatsapp";

export type AuthTab = "signin" | "signup";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "error"; message: string; notConnected: boolean };
type Values = { name: string; email: string; phone: string; password: string };
type Errors = Partial<Record<keyof Values, string>>;

const inputClass = (invalid: boolean) =>
  cn("h-12 w-full rounded-xl border bg-white px-4 text-base outline-none transition focus:border-forest", invalid ? "border-berry" : "border-line");

interface Props {
  initialTab?: AuthTab;
  /** Shows a "Continue as guest" button (used when the panel opens from Add to Cart). */
  onGuest?: () => void;
  guestLabel?: string;
  /** Element to focus first; the dialog passes its heading so a screen reader starts in the right place. */
  autoFocus?: boolean;
}

/** Sign in / Sign up forms. Validates on the page, then asks the auth service, which refuses honestly until the store is connected. */
export default function AuthPanel({ initialTab = "signin", onGuest, guestLabel = "Continue as guest", autoFocus }: Props) {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [tab, setTab] = useState<AuthTab>(initialTab);
  const [values, setValues] = useState<Values>({ name: "", email: "", phone: "", password: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [showPassword, setShowPassword] = useState(false);
  const signup = tab === "signup";

  const set = (k: keyof Values, v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const switchTab = (next: AuthTab) => {
    setTab(next);
    setErrors({});
    setStatus({ kind: "idle" });
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const found: Errors = {};
    if (signup && values.name.trim().length < 2) found.name = "Please enter your name.";
    if (!isEmail(values.email)) found.email = "Enter a valid email address.";
    if (signup && !isIndianMobile(values.phone)) found.phone = "Enter a 10-digit mobile number.";
    if (!values.password) found.password = "Enter your password.";
    else if (signup && values.password.length < 8) found.password = "Use at least 8 characters.";
    setErrors(found);
    const first = (["name", "email", "phone", "password"] as const).find((k) => found[k]);
    if (first) {
      document.getElementById(id(first))?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      if (signup) await signUp({ name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim(), password: values.password });
      else await signIn({ email: values.email.trim(), password: values.password });
      setStatus({ kind: "idle" });
    } catch (err) {
      const notConnected = err instanceof NotConnectedError;
      setStatus({
        kind: "error",
        notConnected,
        message: notConnected
          ? `${signup ? "Sign up" : "Sign in"} is not available yet because the store is not connected. Nothing was saved.`
          : err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.",
      });
    }
  };

  const fieldError = (k: keyof Values) =>
    errors[k] ? (
      <p id={`${id(k)}-err`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-berry">
        <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Values) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${id(k)}-err` : undefined });

  return (
    <div>
      <div role="tablist" aria-label="Sign in or sign up" className="grid grid-cols-2 rounded-full bg-forest/8 p-1">
        {(
          [
            ["signin", "Sign in"],
            ["signup", "Sign up"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            id={id(`tab-${key}`)}
            aria-selected={tab === key}
            aria-controls={id("form")}
            onClick={() => switchTab(key)}
            className={cn("h-11 rounded-full text-[0.95rem] font-semibold transition", tab === key ? "bg-forest text-cream shadow-card" : "text-forest hover:bg-forest/8")}
          >
            {label}
          </button>
        ))}
      </div>

      <form id={id("form")} role="tabpanel" aria-labelledby={id(`tab-${tab}`)} onSubmit={submit} noValidate className="mt-5 space-y-4">
        {signup && (
          <div>
            <label htmlFor={id("name")} className="mb-1.5 block text-sm font-semibold text-forest">
              Full name
            </label>
            <input id={id("name")} type="text" autoComplete="name" autoFocus={autoFocus} value={values.name} onChange={(e) => set("name", e.target.value)} className={inputClass(Boolean(errors.name))} {...a11y("name")} />
            {fieldError("name")}
          </div>
        )}
        <div>
          <label htmlFor={id("email")} className="mb-1.5 block text-sm font-semibold text-forest">
            Email
          </label>
          <input
            id={id("email")}
            type="email"
            autoComplete="email"
            autoFocus={autoFocus && !signup}
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            className={inputClass(Boolean(errors.email))}
            {...a11y("email")}
          />
          {fieldError("email")}
        </div>
        {signup && (
          <div>
            <label htmlFor={id("phone")} className="mb-1.5 block text-sm font-semibold text-forest">
              Mobile number
            </label>
            <input id={id("phone")} type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)} className={inputClass(Boolean(errors.phone))} {...a11y("phone")} />
            {fieldError("phone")}
          </div>
        )}
        <div>
          <label htmlFor={id("password")} className="mb-1.5 block text-sm font-semibold text-forest">
            Password
          </label>
          <div className="relative">
            <input
              id={id("password")}
              type={showPassword ? "text" : "password"}
              autoComplete={signup ? "new-password" : "current-password"}
              value={values.password}
              onChange={(e) => set("password", e.target.value)}
              className={cn(inputClass(Boolean(errors.password)), "pr-12")}
              {...a11y("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute right-1 top-1 flex h-10 w-10 items-center justify-center rounded-full text-forest/70 hover:bg-forest/8"
            >
              {showPassword ? <EyeOff className="h-5 w-5" aria-hidden="true" /> : <Eye className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
          {signup && !errors.password && <p className="mt-1.5 text-xs text-muted">At least 8 characters.</p>}
          {fieldError("password")}
        </div>

        <div aria-live="polite">
          {status.kind === "error" && (
            <div role="alert" className="rounded-2xl border border-berry/40 bg-berry/5 p-4 text-sm text-berry">
              <p className="flex items-start gap-2 font-semibold">
                <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {status.message}
              </p>
              {status.notConnected && (
                <p className="mt-2 text-ink">
                  {onGuest ? "You can continue as a guest" : "You can still shop and check out as a guest"}
                  {site.whatsappEnabled && (
                    <>
                      , or{" "}
                      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-bold text-forest underline underline-offset-4">
                        order on WhatsApp
                      </a>
                    </>
                  )}
                  .
                </p>
              )}
            </div>
          )}
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={status.kind === "sending"}>
          {status.kind === "sending" && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
          {signup ? "Create account" : "Sign in"}
        </Button>
      </form>

      {onGuest && (
        <div className="mt-5 border-t border-line pt-5">
          <Button variant="outline" size="lg" className="w-full" onClick={onGuest}>
            {guestLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
