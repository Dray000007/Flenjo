/**
 * Flenjo Score Calculation Engine
 * Deterministic, config-driven. No AI in V1.
 */

import { SCORE_ACTIVITIES, getScoreLabel } from '@/config/scores';

/**
 * Score a single factor (0–1) using linear interpolation between ideal and penalty zones.
 * - Inside `ideal` range: 1.0 (full score)
 * - Outside `penalty` range: 0.0 (zero score)
 * - Between ideal edge and penalty edge: linear interpolation
 */
function scoreFactor(value, { ideal, penalty }) {
  if (value == null) return 0.7; // neutral when data missing

  const [idealMin, idealMax] = ideal;
  const [penaltyMin, penaltyMax] = penalty;

  // Inside ideal zone → perfect
  if (value >= idealMin && value <= idealMax) return 1.0;

  // Below ideal zone
  if (value < idealMin) {
    if (value <= penaltyMin) return 0.0;
    return (value - penaltyMin) / (idealMin - penaltyMin);
  }

  // Above ideal zone
  if (value > idealMax) {
    if (value >= penaltyMax) return 0.0;
    return 1 - (value - idealMax) / (penaltyMax - idealMax);
  }

  return 0;
}

/**
 * Calculate a single activity score from weather context.
 */
function calculateActivityScore(activity, ctx) {
  let weightedSum   = 0;
  let totalWeight   = 0;

  for (const [factorKey, config] of Object.entries(activity.factors)) {
    const value = ctx[factorKey];
    const factorScore = scoreFactor(value, config);
    weightedSum  += factorScore * config.weight;
    totalWeight  += config.weight;
  }

  const raw = totalWeight > 0 ? (weightedSum / totalWeight) * 100 : 50;
  return Math.round(Math.max(0, Math.min(100, raw)));
}

/**
 * Build weather context for scoring from current + hourly data.
 */
function buildScoreContext(current, hourly) {
  const next6 = hourly.slice(0, 6);
  const maxPrecipProb = Math.max(...next6.map(h => h.precipProb ?? 0), 0);
  const maxWindSpeed  = Math.max(...next6.map(h => h.windSpeed  ?? 0), current.windSpeed);

  return {
    temperature: current.temperature,
    windSpeed:   maxWindSpeed,
    precipProb:  maxPrecipProb,
    visibility:  current.visibility,
    uvIndex:     current.uvIndex ?? 0,
    humidity:    current.humidity,
  };
}

/**
 * Generate all activity scores.
 * @returns Array of { id, label, icon, color, score, scoreLabel, scoreColor, description }
 */
export function generateScores(current, hourly) {
  const ctx = buildScoreContext(current, hourly);

  return SCORE_ACTIVITIES.map(activity => {
    const score = calculateActivityScore(activity, ctx);
    const { label: scoreLabel, color: scoreColor } = getScoreLabel(score);
    return {
      id:          activity.id,
      label:       activity.label,
      icon:        activity.icon,
      color:       activity.color,
      description: activity.description,
      score,
      scoreLabel,
      scoreColor,
    };
  }).sort((a, b) => b.score - a.score);
}
