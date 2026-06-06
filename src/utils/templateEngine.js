/**
 * Flenjo Template Engine
 *
 * Resolves {variable} placeholders in response templates
 * and picks random entries from template arrays.
 *
 * This is the bridge between voiceResponses.js (data)
 * and voiceResponseEngine.js (logic).
 */

import { formatTemperature, formatWindSpeed } from './weatherUtils.js';

// ─── Random picker ────────────────────────────────────────────────
/**
 * Pick a random item from an array.
 * Uses a simple LCG seeded on current minute so the same question
 * asked twice in the same minute gets the same answer (consistent UX),
 * but a different answer the next minute.
 */
export function pickRandom(arr) {
  if (!arr || arr.length === 0) return '';
  // Seed on current minute so responses feel fresh over time
  const seed  = Math.floor(Date.now() / 60000);
  const index = seed % arr.length;
  return arr[index];
}

/** Truly random pick — used when variety matters more than consistency */
export function pickRandomFresh(arr) {
  if (!arr || arr.length === 0) return '';
  return arr[Math.floor(Math.random() * arr.length)];
}

// ─── Variable resolver ────────────────────────────────────────────
/**
 * Replace all {variable} placeholders in a template string.
 *
 * @param {string} template  - Template with {variable} tokens
 * @param {object} vars      - Key/value map of variable → value
 * @returns {string}         - Resolved string
 */
export function resolveTemplate(template, vars) {
  if (!template) return '';
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    const value = vars[key];
    return value !== undefined && value !== null ? String(value) : match;
  });
}

// ─── Weather variable builder ─────────────────────────────────────
/**
 * Build the variable map from a weather context object + units.
 * These are the values injected into every template.
 *
 * @param {object} weatherCtx  - From useVoiceWeatherContext
 * @param {object} units       - { temperature, windSpeed }
 * @param {object} [daily]     - Optional daily[0] for high/low
 */
export function buildVars(weatherCtx, units, daily = null) {
  const tempUnit = units?.temperature || 'celsius';
  const windUnit = units?.windSpeed   || 'kmh';

  return {
    city:        weatherCtx.locationName     || 'your area',
    temperature: formatTemperature(weatherCtx.temperature, tempUnit),
    feelsLike:   formatTemperature(weatherCtx.feelsLike,   tempUnit),
    condition:   (weatherCtx.description    || 'mixed conditions').toLowerCase(),
    windSpeed:   formatWindSpeed(weatherCtx.windSpeed, windUnit),
    rainChance:  weatherCtx.maxPrecipProb   ?? 0,
    humidity:    weatherCtx.humidity        ?? '--',
    uvIndex:     weatherCtx.uvIndex         ?? 0,
    visibility:  weatherCtx.visibility != null ? weatherCtx.visibility : 'unknown',
    high:        daily ? formatTemperature(daily.tempMax, tempUnit) : '--',
    low:         daily ? formatTemperature(daily.tempMin, tempUnit) : '--',
  };
}

// ─── Convenience: pick + resolve in one call ──────────────────────
/**
 * Pick a random template from arr and resolve its variables.
 *
 * @param {string[]} arr        - Template array
 * @param {object}   vars       - Resolved variable map
 * @param {boolean}  [fresh]    - Use truly random pick (default false)
 */
export function renderTemplate(arr, vars, fresh = false) {
  const template = fresh ? pickRandomFresh(arr) : pickRandom(arr);
  return resolveTemplate(template, vars);
}

// ─── Condition classifiers ────────────────────────────────────────
/** Classify temperature into a tier used by clothing responses */
export function classifyTemp(celsius) {
  if (celsius < 0)  return 'freezing';
  if (celsius < 10) return 'cold';
  if (celsius < 18) return 'mild';
  if (celsius < 26) return 'warm';
  return 'hot';
}

/** Classify precipitation probability tier */
export function classifyRain(prob) {
  if (prob >= 60) return 'high';
  if (prob >= 30) return 'medium';
  return 'low';
}

/** True if today is a weekend day */
export function isWeekend() {
  const day = new Date().getDay();
  return day === 0 || day === 6;
}

/** Return 'morning' | 'afternoon' | 'evening' based on current hour */
export function getDayPeriod() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}
