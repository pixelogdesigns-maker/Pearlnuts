import { Banknote, CircleAlert, CreditCard, Gift, Truck } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { delivery, deliveryZones, luckyDraw } from "@/config/commerce";
import { cn, formatINR } from "@/utils/format";
import type { PaymentMethodId } from "@/types";
import {
  amountToFreeDelivery,
  chargesByWeight,
  freeDeliveryTarget,
  isLuckyDrawActive,
  luckyDrawEntries,
  nextLuckyDrawSlab,
  paymentAmounts,
  qualifiesForFreeDelivery,
  zoneForState,
} from "@/utils/pricing";
import { formatWeight } from "@/utils/weight";

/**
 * Totals with the delivery charge, the Cash on Delivery advance split (checkout, when COD is picked), the free-delivery
 * progress bar (only when free delivery is switched on) and the lucky-draw hint. Used on the cart and checkout pages.
 *
 * Delivery depends on how the customer pays and on the parcel weight (see deliveryZones in config/commerce.ts):
 *  - cart page: the method and state are not chosen yet, so delivery is only "Calculated at checkout";
 *  - checkout: the price for the chosen method and state. A state with no prices yet shows a notice instead of a total.
 */
export default function CartSummary({
  subtotal,
  weightGrams,
  context,
  paymentMethod,
  state,
  children,
}: {
  subtotal: number;
  /** Total parcel weight in grams. */
  weightGrams: number;
  context: "cart" | "checkout";
  /** Checkout only: the chosen payment method. */
  paymentMethod?: PaymentMethodId;
  /** Checkout only: the state picked in the address ("" until chosen). */
  state?: string;
  children?: ReactNode;
}) {
  const free = qualifiesForFreeDelivery(subtotal);
  const zone = zoneForState(state);
  const stateChosen = Boolean(state);
  const method = paymentMethod ?? "online";
  const amounts = zone ? paymentAmounts(subtotal, weightGrams, method, zone) : null;
  const codSplit = context === "checkout" && method === "cod" && amounts !== null;
  const toGo = amountToFreeDelivery(subtotal);
  const progress = Math.min(100, Math.round((subtotal / freeDeliveryTarget()) * 100));
  const entries = isLuckyDrawActive() ? luckyDrawEntries(subtotal) : 0;
  const next = isLuckyDrawActive() ? nextLuckyDrawSlab(subtotal) : null;
  const weightText = weightGrams > 0 ? formatWeight(weightGrams) : "";

  const homeZone = deliveryZones[0];

  return (
    <div className="rounded-3xl border border-line bg-white p-6 shadow-card">
      <h2 className="text-2xl font-semibold text-forest">Order summary</h2>

      <dl className="mt-5 space-y-3 text-[0.95rem]">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="font-semibold">{formatINR(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Discount</dt>
          <dd className="font-semibold">—</dd>
        </div>
        {context === "cart" ? (
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Delivery</dt>
            <dd className="text-right font-semibold text-forest" data-testid="delivery-charge">
              Calculated at checkout
            </dd>
          </div>
        ) : (
          <div className="flex justify-between gap-4">
            <dt className="text-muted">
              Delivery
              {zone && weightText && method === "online" && chargesByWeight(zone) && <span className="block text-xs">{weightText} parcel</span>}
            </dt>
            <dd className={cn("text-right font-semibold", amounts && amounts.deliveryCharge === 0 && "text-forest")} data-testid="delivery-charge">
              {!amounts ? "Not set yet" : amounts.deliveryCharge === 0 ? "Free" : formatINR(amounts.deliveryCharge)}
            </dd>
          </div>
        )}
        {context === "checkout" && amounts && (
          <div className="flex items-baseline justify-between border-t border-line pt-4">
            <dt className="text-lg font-bold">Total</dt>
            <dd className="font-display text-3xl font-bold text-forest" data-testid="order-total">
              {formatINR(amounts.total)}
            </dd>
          </div>
        )}
      </dl>

      {context === "checkout" && !stateChosen && (
        <p className="mt-3 text-xs text-muted" data-testid="state-hint">
          Delivery is shown for {homeZone.name}. Choose your state to confirm.
        </p>
      )}
      {context === "checkout" && !zone && (
        <div role="status" data-testid="outside-zone-notice" className="mt-4 flex items-start gap-2 rounded-2xl border border-berry/40 bg-berry/5 p-4 text-sm text-berry">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            We have delivery charges for {deliveryZones.map((z) => z.name).join(", ")} only so far, so we cannot take an order for {state} yet. Nothing has been charged.{" "}
            <Link to="/contact" className="font-bold text-forest underline underline-offset-4">
              Contact us
            </Link>{" "}
            and we will help.
          </span>
        </div>
      )}

      {codSplit && amounts && (
        <dl className="mt-4 space-y-2 rounded-2xl bg-sandal-light p-4 text-[0.95rem]" data-testid="cod-split">
          <div className="flex justify-between gap-4">
            <dt className="font-semibold text-forest">Pay now (advance)</dt>
            <dd className="font-bold text-forest" data-testid="pay-now">
              {formatINR(amounts.payNow)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Pay in cash on delivery</dt>
            <dd className="font-semibold" data-testid="pay-on-delivery">
              {formatINR(amounts.payOnDelivery)}
            </dd>
          </div>
        </dl>
      )}

      {delivery.freeDeliveryEnabled && (
        <div className="mt-5 rounded-2xl bg-cream p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-forest">
            <Truck className="h-4 w-4 text-gold-dark" aria-hidden="true" />
            {free ? "You've unlocked free delivery!" : `Add ${formatINR(toGo)} more for free delivery`}
          </p>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-label="Progress to free delivery" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
            <div className="gold-gradient h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-2 text-xs text-muted">Free delivery on orders above {formatINR(delivery.freeAbove)}.</p>
        </div>
      )}

      {isLuckyDrawActive() && (
        <p className="mt-3 flex items-start gap-2 rounded-2xl bg-forest/6 p-4 text-sm text-forest">
          <Gift className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
          <span>
            {entries > 0 ? (
              <>
                This order earns <strong>{entries}</strong> lucky draw {entries === 1 ? "entry" : "entries"}.
              </>
            ) : (
              <>Orders of {formatINR(luckyDraw.minPurchase)} or more enter the lucky draw.</>
            )}
            {next && entries > 0 && (
              <>
                {" "}
                Add {formatINR(next.needed)} more for {next.entries} entries.
              </>
            )}
          </span>
        </p>
      )}

      <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 px-1 text-xs font-medium text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Banknote className="h-4 w-4 text-gold-dark" aria-hidden="true" />
          Cash on Delivery
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CreditCard className="h-4 w-4 text-gold-dark" aria-hidden="true" />
          Online Payment
        </span>
      </p>

      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
