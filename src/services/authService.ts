/**
 * Customer sign-in and sign-up. Nothing is checked or stored here until the store backend is connected, so these
 * refuse with a NotConnectedError instead of pretending that someone signed in.
 *
 * TODO(wish): connect to the member / login feature from the official WISH Headless documentation. Some headless
 * platforms use a hosted login page and a redirect instead of an in-page form; if that is the case here, the
 * "Sign in" and "Sign up" buttons should start that redirect and the password fields can be removed.
 * The password is never logged, saved or put in a URL by this project.
 */
import { isWishConnected, NotConnectedError, notImplemented } from "./wishApi";

export interface SignInInput {
  email: string;
  password: string;
}

export interface SignUpInput {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export async function signIn(input: SignInInput): Promise<void> {
  void input;
  if (!isWishConnected()) throw new NotConnectedError("Sign in");
  return notImplemented("Sign in");
}

export async function signUp(input: SignUpInput): Promise<void> {
  void input;
  if (!isWishConnected()) throw new NotConnectedError("Sign up");
  return notImplemented("Sign up");
}
