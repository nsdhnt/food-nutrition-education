import type { NutrientId } from "./nutrient";

export type Food = {
  id: number;
  name: string;
  nutrients: {
    id: NutrientId;
    point: number;
  }[];
};