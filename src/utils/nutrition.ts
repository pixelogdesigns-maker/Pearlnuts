import type { NutritionFacts, WeightKey } from "@/types";

/** Pack weight in grams ("250g" -> 250, "1kg" -> 1000). */
export function gramsOf(weight: WeightKey): number {
  return weight.endsWith("kg") ? parseFloat(weight) * 1000 : parseFloat(weight);
}

/**
 * Values in `NutritionFacts` are per 100g, so a pack is simply that many hundred
 * grams of them: 50g is half, 250g is two and a half times, 1kg is ten times.
 */
export function nutritionForPack(facts: NutritionFacts, weight: WeightKey): NutritionFacts {
  const factor = gramsOf(weight) / 100;
  const round = (v: number, digits: number) => Number((v * factor).toFixed(digits));
  return {
    energyKcal: round(facts.energyKcal, 0),
    proteinG: round(facts.proteinG, 1),
    carbsG: round(facts.carbsG, 1),
    fatG: round(facts.fatG, 1),
  };
}

const fmt = (v: number) => v.toLocaleString("en-IN", { maximumFractionDigits: 1 });
export const formatKcal = (v: number) => `${fmt(v)} kcal`;
export const formatGrams = (v: number) => `${fmt(v)} g`;
