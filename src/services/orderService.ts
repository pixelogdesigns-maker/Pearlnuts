/**
 * Orders and payment. IMPORTANT: this project never simulates a payment or an order confirmation.
 *
 * `placeOrder` must hand the cart and the customer's details to the WISH Headless checkout / payment workflow and
 * return what that workflow says (for example a hosted-checkout address to send the visitor to). Until the store
 * is connected it refuses with a NotConnectedError, and the checkout page shows that honestly.
 */
import type { OrderRequest } from "@/types";
import { isWishConnected, NotConnectedError, notImplemented } from "./wishApi";

export interface PlaceOrderResult {
  /** Where to send the visitor next (the store's hosted checkout or payment page). */
  redirectUrl: string;
}

export async function placeOrder(request: OrderRequest): Promise<PlaceOrderResult> {
  void request;
  if (!isWishConnected()) throw new NotConnectedError("Ordering");
  // TODO(wish): create the store checkout from `request.lines` + `request.details` with the documented call,
  // then return the address the store gives for payment.
  return notImplemented("Placing an order");
}
