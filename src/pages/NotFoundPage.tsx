import { Compass } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import StateMessage from "@/components/common/StateMessage";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function NotFoundPage() {
  usePageTitle("Page not found");
  return (
    <div className="container-x py-16">
      <StateMessage
        icon={Compass}
        title="We couldn't find that page"
        actions={
          <>
            <ButtonLink to="/">Go to home</ButtonLink>
            <ButtonLink to="/shop" variant="outline">
              Browse products
            </ButtonLink>
          </>
        }
      >
        The link may be old, or the page may have moved.
      </StateMessage>
    </div>
  );
}
