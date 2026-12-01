import { TheoryModule } from '../types';
import { FOOD_SUSTAINABILITY_THEORIES } from './tracks/foodSustainabilityTheories';
import { MOTIVATION_THEORIES } from './tracks/motivationTheories';
import { PERSUASION_THEORIES } from './tracks/persuasionTheories';
import { HABIT_ADOPTION_THEORIES } from './tracks/habitAdoptionTheories';
import { RISK_VALUE_THEORIES } from './tracks/riskValueTheories';
import { HEURISTICS_NUDGES_THEORIES } from './tracks/heuristicsNudgesTheories';
import { TIME_SOCIAL_THEORIES } from './tracks/timeSocialTheories';

export const THEORIES: TheoryModule[] = [
  ...FOOD_SUSTAINABILITY_THEORIES,
  ...MOTIVATION_THEORIES,
  ...PERSUASION_THEORIES,
  ...HABIT_ADOPTION_THEORIES,
  ...RISK_VALUE_THEORIES,
  ...HEURISTICS_NUDGES_THEORIES,
  ...TIME_SOCIAL_THEORIES,
];
