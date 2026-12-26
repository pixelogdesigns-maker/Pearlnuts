/**
 * Contact form. Nothing is stored or sent until a backend exists, so these refuse
 * with a NotConnectedError instead of pretending to succeed.
 * TODO(wish): save the email as a store contact / send the message with the documented calls.
 */
import { isWishConnected, NotConnectedError, notImplemented } from "./wishApi";

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export async function sendContactMessage(message: ContactMessage): Promise<void> {
  void message;
  if (!isWishConnected()) throw new NotConnectedError("The contact form");
  return notImplemented("Sending a message");
}
