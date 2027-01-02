export type NutrientId =
  | "mineral"
  | "carbohydrate"
  | "fat"
  | "vitamin"
  | "protein";

export type Nutrient = {
  id: NutrientId;
  name: string;
  color: string;
  icon: string;
};