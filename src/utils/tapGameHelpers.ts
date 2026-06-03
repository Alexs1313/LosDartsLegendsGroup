import {tapGameObjectives, type TapGameObjective} from '../data/tapGameObjectives';
import {hallOfFameLegends, type HallOfFameLegend} from '../data/hallOfFameLegends';

const POINTS_PER_OBJECTIVE = 5;

export function getObjectiveForScore(score: number): TapGameObjective {
  const index =
    Math.floor(score / POINTS_PER_OBJECTIVE) % tapGameObjectives.length;
  return tapGameObjectives[index];
}

export function isLegendInObjective(
  legendId: string,
  objective: TapGameObjective,
): boolean {
  return objective.legendIds.includes(legendId);
}

export function pickSpawnLegend(): HallOfFameLegend {
  const index = Math.floor(Math.random() * hallOfFameLegends.length);
  return hallOfFameLegends[index];
}

export function pickSpawnX(
  fieldWidth: number,
  iconSize: number,
  padding: number,
): number {
  const min = padding;
  const max = Math.max(min, fieldWidth - iconSize - padding);
  return min + Math.random() * (max - min);
}
