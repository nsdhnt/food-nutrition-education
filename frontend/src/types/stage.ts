import type { NutrientId } from "./nutrient";

export type Stage = {
  id: number;
  foodIds: number[];
  targetNutrients: NutrientId[];
};