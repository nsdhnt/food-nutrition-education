import foods from "../data/foods.json";
import type { Food } from "../types/food";

export function getFoods(): Food[] {
  return foods as Food[];
}

export function getFoodsByIds(ids: number[]): Food[] {
  return getFoods().filter((food) => {
    return ids.includes(food.id);
  });
}