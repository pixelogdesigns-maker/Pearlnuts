import AuthPanel from "@/components/auth/AuthPanel";
import PageHeader from "@/components/common/PageHeader";
import { usePageTitle } from "@/hooks/usePageTitle";

/** Sign in / Sign up. The forms check the details, then say plainly that accounts are not connected yet. */
export default function AccountPage() {
  usePageTitle("Sign in or sign up");
  return (
    <>
      <PageHeader title="My account" crumbs={[{ label: "Home", to: "/" }, { label: "My account" }]} intro="Sign in or create an account for faster checkout and order tracking." />
      <div className="container-x py-12 sm:py-16">
        <div className="mx-auto max-w-md rounded-[1.75rem] border border-line bg-white p-6 shadow-card sm:p-8">
          <AuthPanel />
        </div>
        <p className="mx-auto mt-6 max-w-md text-center text-sm text-muted">You do not need an account to order. You can add to cart and check out as a guest.</p>
      </div>
    </>
  );
}
