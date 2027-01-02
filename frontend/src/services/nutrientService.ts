import nutrients from "../data/nutrients.json";
import type { Nutrient } from "../types/nutrient";
import type { NutrientId } from "../types/nutrient";

export function getNutrients(): Nutrient[] {
  return nutrients as Nutrient[];
}

export function getNutrientsByIds(ids: NutrientId[]): Nutrient[] {
  return getNutrients().filter((nutrient) => {
    return ids.includes(nutrient.id);
  });
}