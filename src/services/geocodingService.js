/**
 * Open-Meteo Geocoding API + GPS location detection
 * Docs: https://open-meteo.com/en/docs/geocoding-api
 *
 * Reverse geocoding strategy:
 *   1. Try Open-Meteo geocoding search near the GPS coordinates
 *      (search by lat/lon bounding box isn't supported, so we use the forecast
 *       API's timezone string to extract a city name as fallback)
 *   2. Try Nominatim (works in browser, blocked in Node dev sandbox)
 *   3. Fall back to a readable "near lat, lon" label
 */

const GEO_BASE      = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_BASE = 'https://api.open-meteo.com/v1/forecast';

// ─── Forward geocoding ─────────────────────────────────────────────
export async function searchLocations(query, count = 8) {
  if (!query || query.trim().length < 2) return [];

  const params = new URLSearchParams({
    name:     query.trim(),
    count,
    language: 'en',
    format:   'json',
  });

  const res = await fetch(`${GEO_BASE}?${params}`);
  if (!res.ok) throw new Error(`Geocoding error ${res.status}`);
  const data = await res.json();

  return (data.results || []).map(normaliseLocation);
}

// ─── Reverse geocoding ─────────────────────────────────────────────
export async function reverseGeocode(lat, lon) {
  // Strategy 1: Nominatim (works in real browsers, may be blocked in some envs)
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
      { headers: { 'Accept-Language': 'en' }, signal: AbortSignal.timeout(6000) }
    );
    if (res.ok) {
      const d    = await res.json();
      const city = d.address?.city || d.address?.town || d.address?.village
                || d.address?.county || d.address?.municipality || 'Unknown';
      const country = d.address?.country || '';
      return {
        id:          `gps-${lat.toFixed(4)}-${lon.toFixed(4)}`,
        name:        city,
        country,
        countryCode: d.address?.country_code?.toUpperCase() || '',
        admin1:      d.address?.state || '',
        lat, lon,
        timezone:    'auto',
        displayName: [city, country].filter(Boolean).join(', '),
      };
    }
  } catch { /* fall through */ }

  // Strategy 2: Open-Meteo forecast timezone string
  // Returns e.g. "Europe/London" → extract city segment
  try {
    const params = new URLSearchParams({
      latitude: lat, longitude: lon,
      current:  'temperature_2m',
      timezone: 'auto',
    });
    const res = await fetch(`${FORECAST_BASE}?${params}`,
      { signal: AbortSignal.timeout(6000) });
    if (res.ok) {
      const d        = await res.json();
      const tz       = d.timezone || '';          // e.g. "Europe/London"
      const cityRaw  = tz.split('/').pop() || ''; // "London"
      const city     = cityRaw.replace(/_/g, ' '); // "New York"
      if (city) {
        // Try to resolve full location details by searching the city name
        try {
          const locs = await searchLocations(city, 5);
          // Pick closest result
          const best = locs.reduce((prev, cur) => {
            const dPrev = dist(lat, lon, prev.lat, prev.lon);
            const dCur  = dist(lat, lon, cur.lat,  cur.lon);
            return dCur < dPrev ? cur : prev;
          }, locs[0]);
          if (best) return { ...best, id: `gps-${lat.toFixed(4)}-${lon.toFixed(4)}`, lat, lon };
        } catch { /* fall through to tz label */ }

        return {
          id:          `gps-${lat.toFixed(4)}-${lon.toFixed(4)}`,
          name:        city,
          country:     '',
          countryCode: '',
          admin1:      '',
          lat, lon,
          timezone:    tz,
          displayName: city,
        };
      }
    }
  } catch { /* fall through */ }

  // Strategy 3: Human-readable coordinate label
  const latDir = lat >= 0 ? 'N' : 'S';
  const lonDir = lon >= 0 ? 'E' : 'W';
  return {
    id:          `gps-${lat.toFixed(4)}-${lon.toFixed(4)}`,
    name:        `${Math.abs(lat).toFixed(2)}°${latDir}`,
    country:     '',
    countryCode: '',
    admin1:      '',
    lat, lon,
    timezone:    'auto',
    displayName: `${Math.abs(lat).toFixed(2)}°${latDir}, ${Math.abs(lon).toFixed(2)}°${lonDir}`,
  };
}

// ─── GPS ───────────────────────────────────────────────────────────
export function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos  => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      err  => {
        const messages = {
          1: 'Location access denied — please allow location in your browser settings',
          2: 'Location unavailable — try searching manually',
          3: 'Location request timed out — try searching manually',
        };
        reject(new Error(messages[err.code] || err.message));
      },
      { timeout: 10000, maximumAge: 60000, enableHighAccuracy: false }
    );
  });
}

// ─── Helpers ───────────────────────────────────────────────────────
function normaliseLocation(r) {
  const parts = [r.name];
  if (r.admin1)  parts.push(r.admin1);
  if (r.country) parts.push(r.country);
  return {
    id:          r.id,
    name:        r.name,
    country:     r.country     || '',
    countryCode: r.country_code || '',
    admin1:      r.admin1      || '',
    lat:         r.latitude,
    lon:         r.longitude,
    timezone:    r.timezone    || 'auto',
    population:  r.population  || 0,
    displayName: parts.join(', '),
  };
}

function dist(lat1, lon1, lat2, lon2) {
  return Math.sqrt((lat1 - lat2) ** 2 + (lon1 - lon2) ** 2);
}
