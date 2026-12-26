import type { Category, CategorySlug } from "@/types";
import { sampleCategories } from "./sample/catalog";
import { isWishConnected, notImplemented } from "./wishApi";

const tick = () => new Promise<void>((resolve) => setTimeout(resolve, 80));

export async function getCategories(): Promise<Category[]> {
  if (isWishConnected()) return notImplemented("Loading categories");
  await tick();
  return sampleCategories;
}

export async function getCategory(slug: string): Promise<Category | undefined> {
  if (isWishConnected()) return notImplemented("Loading a category");
  await tick();
  return sampleCategories.find((c) => c.slug === (slug as CategorySlug));
}
