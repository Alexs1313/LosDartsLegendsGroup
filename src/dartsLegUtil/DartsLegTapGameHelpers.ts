import {dartsLegTapGameObjectives, type DartsLegTapGameObjective} from '../dartsLegData/DartsLegTapGameObjectives';
import {dartsLegHallOfFameLegends, type DartsLegHallOfFameLegend} from '../dartsLegData/DartsLegHallOfFameLegends';

const POINTS_PER_OBJECTIVE = 5;

export function getObjectiveForScore(score: number): DartsLegTapGameObjective {
  const index =
    Math.floor(score / POINTS_PER_OBJECTIVE) % dartsLegTapGameObjectives.length;
  return dartsLegTapGameObjectives[index];
}

export function isLegendInObjective(
  legendId: string,
  objective: DartsLegTapGameObjective,
): boolean {
  return objective.legendIds.includes(legendId);
}

export function pickSpawnLegend(): DartsLegHallOfFameLegend {
  const index = Math.floor(Math.random() * dartsLegHallOfFameLegends.length);
  return dartsLegHallOfFameLegends[index];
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
