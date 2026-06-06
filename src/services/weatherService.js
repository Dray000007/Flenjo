/**
 * Open-Meteo Forecast & Air Quality API service
 * Docs: https://open-meteo.com/en/docs
 */

const FORECAST_BASE  = 'https://api.open-meteo.com/v1/forecast';
const AIR_QUALITY_BASE = 'https://air-quality-api.open-meteo.com/v1/air-quality';

// Simple in-memory cache  { key -> { data, ts } }
const cache = new Map();
const CACHE_TTL = 10 * 60 * 1000; // 10 minutes

function getCached(key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.ts > CACHE_TTL) { cache.delete(key); return null; }
  return entry.data;
}
function setCached(key, data) { cache.set(key, { data, ts: Date.now() }); }

async function apiFetch(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API error ${res.status}: ${res.statusText}`);
  return res.json();
}

/**
 * Fetch complete forecast for a location.
 * Returns raw Open-Meteo response; transformation is in weatherUtils.
 */
export async function fetchForecast(lat, lon) {
  const key = `forecast-${lat.toFixed(4)}-${lon.toFixed(4)}`;
  const cached = getCached(key);
  if (cached) return cached;

  const params = new URLSearchParams({
    latitude:  lat,
    longitude: lon,
    current: [
      'temperature_2m','relative_humidity_2m','apparent_temperature',
      'is_day','precipitation','rain','weather_code',
      'cloud_cover','wind_speed_10m','wind_direction_10m',
      'surface_pressure','visibility','uv_index',
    ].join(','),
    hourly: [
      'temperature_2m','apparent_temperature','precipitation_probability',
      'precipitation','weather_code','wind_speed_10m','visibility',
      'uv_index','is_day',
    ].join(','),
    daily: [
      'weather_code','temperature_2m_max','temperature_2m_min',
      'apparent_temperature_max','apparent_temperature_min',
      'sunrise','sunset','precipitation_sum','precipitation_probability_max',
      'wind_speed_10m_max','uv_index_max',
    ].join(','),
    timezone: 'auto',
    forecast_days: 7,
    wind_speed_unit: 'kmh',
  });

  const data = await apiFetch(`${FORECAST_BASE}?${params}`);
  setCached(key, data);
  return data;
}

/**
 * Fetch air quality data.
 */
export async function fetchAirQuality(lat, lon) {
  const key = `aq-${lat.toFixed(4)}-${lon.toFixed(4)}`;
  const cached = getCached(key);
  if (cached) return cached;

  const params = new URLSearchParams({
    latitude:  lat,
    longitude: lon,
    current: ['pm10','pm2_5','carbon_monoxide','nitrogen_dioxide','ozone','european_aqi'].join(','),
    hourly:  ['pm10','pm2_5','european_aqi'].join(','),
    timezone: 'auto',
    forecast_days: 1,
  });

  const data = await apiFetch(`${AIR_QUALITY_BASE}?${params}`);
  setCached(key, data);
  return data;
}

export function clearCache() { cache.clear(); }
