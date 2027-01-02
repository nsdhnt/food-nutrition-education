import stages from "../data/stages.json";
import type { Stage } from "../types/stage";

export function getStages(): Stage[] {
  return stages as Stage[];
}

export function getStageById(id: number): Stage | undefined {
  return getStages().find((stage) => {
    return id === stage.id;
  });
}