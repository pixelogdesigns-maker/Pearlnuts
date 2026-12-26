/**
 * WISH Headless client. This is the ONLY file that should know how to reach the store backend.
 *
 * Status: NOT CONNECTED. No endpoints are invented here. When the official WISH Headless API documentation is
 * available, add the real calls in the service files (productService, categoryService, cartService, orderService)
 * on top of `wishFetch`, and keep every function's return type the same so no page has to change.
 *
 * Security: this runs in the browser, so only PUBLIC values may be used (VITE_WISH_API_BASE_URL, VITE_WISH_CLIENT_ID).
 * Private keys, secrets and admin tokens must never be placed in this project.
 */

const baseUrl = ((import.meta.env.VITE_WISH_API_BASE_URL as string | undefined) ?? "").replace(/\/$/, "");
const clientId = (import.meta.env.VITE_WISH_CLIENT_ID as string | undefined) ?? "";

/** Thrown when a feature needs the store backend and the backend is not configured yet. */
export class NotConnectedError extends Error {
  readonly feature: string;
  constructor(feature: string) {
    super(`${feature} is not connected to the store yet.`);
    this.name = "NotConnectedError";
    this.feature = feature;
  }
}

export const isWishConnected = (): boolean => Boolean(baseUrl && clientId);

export const dataSource = (): "sample" | "live" => (isWishConnected() ? "live" : "sample");

/**
 * Low-level request helper. It adds the base address and reads JSON. It does not add authentication:
 * TODO(wish): add the authentication the official documentation asks for (using the public client id only).
 */
export async function wishFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!isWishConnected()) throw new NotConnectedError("The store");
  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init.headers ?? {}) },
  });
  if (!response.ok) throw new Error(`The store answered with an error (${response.status}).`);
  return (await response.json()) as T;
}

/** Used by services that are connected in configuration but have no real implementation yet. */
export function notImplemented(feature: string): never {
  throw new Error(`${feature} is not implemented yet. Add it from the WISH Headless documentation.`);
}
