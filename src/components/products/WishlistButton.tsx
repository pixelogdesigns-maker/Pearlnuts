import { Heart } from "lucide-react";
import { useToast } from "@/hooks/useToast";
import { useWishlist } from "@/hooks/useWishlist";
import { cn } from "@/utils/format";

export default function WishlistButton({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const { has, toggle } = useWishlist();
  const toast = useToast();
  const saved = has(slug);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
      onClick={() => {
        const added = toggle(slug);
        toast.info(added ? `${name} saved to your wishlist.` : `${name} removed from your wishlist.`);
      }}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-forest shadow-sm backdrop-blur transition hover:scale-105 hover:bg-white",
        className,
      )}
    >
      <Heart className={cn("h-5 w-5 transition", saved && "fill-berry text-berry")} aria-hidden="true" />
    </button>
  );
}
