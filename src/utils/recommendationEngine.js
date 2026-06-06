/**
 * Flenjo Recommendation Engine
 * Pure deterministic rule evaluator.
 * Designed for future AI augmentation — replace `evaluateRules` with an
 * AI call and keep the same output schema.
 */

import {
  CLOTHING_RULES,
  TRAVEL_RULES,
  HEALTH_RULES,
  ACTIVITY_RULES,
} from '@/config/recommendations';

const ALL_RULES = [...CLOTHING_RULES, ...TRAVEL_RULES, ...HEALTH_RULES, ...ACTIVITY_RULES];

/**
 * Build the context object passed to every rule condition.
 */
function buildContext(current, airQuality) {
  return {
    temp:        current.temperature,
    feelsLike:   current.feelsLike,
    humidity:    current.humidity,
    windSpeed:   current.windSpeed,
    visibility:  current.visibility,
    uvIndex:     current.uvIndex ?? 0,
    cloudCover:  current.cloudCover,
    precipProb:  current.precipitation > 0 ? 80 : 0, // use current precip as proxy
    isDay:       current.isDay,
    weatherCode: current.weatherCode,
    aqi:         airQuality?.aqi ?? null,
  };
}

/**
 * Build context using hourly forecast for a specific hour.
 * Better for time-aware recommendations.
 */
function buildHourlyContext(current, hourly, airQuality) {
  // Use max precip probability in the next 6 hours for travel/clothing decisions
  const next6 = hourly.slice(0, 6);
  const maxPrecipProb = Math.max(...next6.map(h => h.precipProb ?? 0), 0);
  const maxWindSpeed  = Math.max(...next6.map(h => h.windSpeed  ?? 0), 0);

  return {
    temp:        current.temperature,
    feelsLike:   current.feelsLike,
    humidity:    current.humidity,
    windSpeed:   maxWindSpeed,
    visibility:  current.visibility,
    uvIndex:     current.uvIndex ?? 0,
    cloudCover:  current.cloudCover,
    precipProb:  maxPrecipProb,
    isDay:       current.isDay,
    weatherCode: current.weatherCode,
    aqi:         airQuality?.aqi ?? null,
  };
}

/**
 * Evaluate all rules and return matched recommendations sorted by priority.
 * @returns { clothing[], travel[], health[], activity[] }
 */
export function generateRecommendations(current, hourly, airQuality) {
  const ctx = buildHourlyContext(current, hourly, airQuality);

  const matched = ALL_RULES
    .filter(rule => {
      try { return rule.condition(ctx); }
      catch { return false; }
    })
    .sort((a, b) => b.priority - a.priority);

  return {
    clothing: matched.filter(r => r.category === 'clothing'),
    travel:   matched.filter(r => r.category === 'travel'),
    health:   matched.filter(r => r.category === 'health'),
    activity: matched.filter(r => r.category === 'activity'),
    all:      matched,
  };
}
