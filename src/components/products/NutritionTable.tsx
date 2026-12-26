import type { NutritionFacts, WeightKey } from "@/types";
import { formatGrams, formatKcal, nutritionForPack } from "@/utils/nutrition";

/**
 * One-column nutrition table that follows the pack size picked above it:
 * the heading reads "Per 100g", "Per 250g", "Per 1kg" and the values are
 * scaled to match.
 */
export default function NutritionTable({ facts, weight }: { facts: NutritionFacts; weight: WeightKey }) {
  const pack = nutritionForPack(facts, weight);
  const rows: [string, string][] = [
    ["Energy", formatKcal(pack.energyKcal)],
    ["Protein", formatGrams(pack.proteinG)],
    ["Carbohydrates", formatGrams(pack.carbsG)],
    ["Fat", formatGrams(pack.fatG)],
  ];

  return (
    <table className="mt-4 w-full text-left text-[0.95rem]" data-testid="nutrition-table">
      <caption className="mb-2 text-left text-xs text-muted">Typical values. They change with the pack size you pick above.</caption>
      <thead>
        <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
          <th scope="col" className="py-2 font-medium">
            <span className="sr-only">Nutrient</span>
          </th>
          <th scope="col" className="py-2 text-right font-medium" data-testid="nutrition-heading">
            Per {weight}
          </th>
        </tr>
      </thead>
      <tbody aria-live="polite">
        {rows.map(([k, v]) => (
          <tr key={k} className="border-b border-line last:border-0">
            <th scope="row" className="py-2.5 font-medium">
              {k}
            </th>
            <td className="py-2.5 text-right font-semibold tabular-nums text-forest">{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
