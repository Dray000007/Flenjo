/**
 * Transform raw Open-Meteo API responses into clean, UI-ready data structures.
 */

export const WMO_CODES = {
  0:  { label: 'Clear sky',           dayIcon: 'sun',            nightIcon: 'moon'           },
  1:  { label: 'Mainly clear',        dayIcon: 'sun-cloud',      nightIcon: 'moon-cloud'     },
  2:  { label: 'Partly cloudy',       dayIcon: 'cloud-sun',      nightIcon: 'cloud-moon'     },
  3:  { label: 'Overcast',            dayIcon: 'cloud',          nightIcon: 'cloud'          },
  45: { label: 'Fog',                 dayIcon: 'cloud-fog',      nightIcon: 'cloud-fog'      },
  48: { label: 'Icing fog',           dayIcon: 'cloud-fog',      nightIcon: 'cloud-fog'      },
  51: { label: 'Light drizzle',       dayIcon: 'cloud-drizzle',  nightIcon: 'cloud-drizzle'  },
  53: { label: 'Drizzle',             dayIcon: 'cloud-drizzle',  nightIcon: 'cloud-drizzle'  },
  55: { label: 'Heavy drizzle',       dayIcon: 'cloud-drizzle',  nightIcon: 'cloud-drizzle'  },
  61: { label: 'Slight rain',         dayIcon: 'cloud-rain',     nightIcon: 'cloud-rain'     },
  63: { label: 'Rain',                dayIcon: 'cloud-rain',     nightIcon: 'cloud-rain'     },
  65: { label: 'Heavy rain',          dayIcon: 'cloud-rain',     nightIcon: 'cloud-rain'     },
  71: { label: 'Slight snow',         dayIcon: 'cloud-snow',     nightIcon: 'cloud-snow'     },
  73: { label: 'Snow',                dayIcon: 'cloud-snow',     nightIcon: 'cloud-snow'     },
  75: { label: 'Heavy snow',          dayIcon: 'cloud-snow',     nightIcon: 'cloud-snow'     },
  77: { label: 'Snow grains',         dayIcon: 'cloud-snow',     nightIcon: 'cloud-snow'     },
  80: { label: 'Slight showers',      dayIcon: 'cloud-rain',     nightIcon: 'cloud-rain'     },
  81: { label: 'Showers',             dayIcon: 'cloud-rain',     nightIcon: 'cloud-rain'     },
  82: { label: 'Violent showers',     dayIcon: 'cloud-rain',     nightIcon: 'cloud-rain'     },
  85: { label: 'Snow showers',        dayIcon: 'cloud-snow',     nightIcon: 'cloud-snow'     },
  86: { label: 'Heavy snow showers',  dayIcon: 'cloud-snow',     nightIcon: 'cloud-snow'     },
  95: { label: 'Thunderstorm',        dayIcon: 'cloud-lightning', nightIcon: 'cloud-lightning'},
  96: { label: 'Thunderstorm + hail', dayIcon: 'cloud-lightning', nightIcon: 'cloud-lightning'},
  99: { label: 'Thunderstorm + hail', dayIcon: 'cloud-lightning', nightIcon: 'cloud-lightning'},
};

/**
 * Determine whether it is currently daytime using sunrise/sunset strings.
 * This is evaluated at RENDER time (not cache time) so it never goes stale.
 *
 * Priority:
 *  1. Sunrise & sunset strings from the daily forecast  (most accurate)
 *  2. is_day integer/boolean from the API current block (good when fresh)
 *  3. Local clock hour 06:00–20:00 (last resort)
 */
export function resolveIsDay(apiIsDay, sunriseStr, sunsetStr) {
  // 1. Sunrise/sunset comparison (accurate even with cached data)
  if (sunriseStr && sunsetStr) {
    const now     = Date.now();
    const sunrise = new Date(sunriseStr).getTime();
    const sunset  = new Date(sunsetStr).getTime();
    if (!isNaN(sunrise) && !isNaN(sunset)) return now >= sunrise && now <= sunset;
  }
  // 2. API field
  if (typeof apiIsDay === 'number')  return apiIsDay === 1;
  if (typeof apiIsDay === 'boolean') return apiIsDay;
  // 3. Clock fallback
  const h = new Date().getHours();
  return h >= 6 && h < 20;
}

export function getWeatherDescription(code, isDay = true) {
  const entry = WMO_CODES[code] || { label: 'Unknown', dayIcon: 'cloud', nightIcon: 'cloud-moon' };
  return {
    label:     entry.label,
    icon:      isDay ? entry.dayIcon : entry.nightIcon,
    dayIcon:   entry.dayIcon,
    nightIcon: entry.nightIcon,
  };
}

/**
 * Transform raw forecast API response into structured current conditions.
 * NOTE: iconKey is stored with BOTH day + night variants so callers can
 * re-derive the correct icon at render time without re-fetching.
 */
export function transformCurrentWeather(raw) {
  const c       = raw.current;
  const daily   = raw.daily;
  // Use today's sunrise/sunset for accurate day/night determination
  const sunriseStr = daily?.sunrise?.[0] || null;
  const sunsetStr  = daily?.sunset?.[0]  || null;
  const isDay      = resolveIsDay(c.is_day, sunriseStr, sunsetStr);
  const wmo        = WMO_CODES[c.weather_code] || { label: 'Unknown', dayIcon: 'cloud', nightIcon: 'cloud-moon' };

  return {
    temperature:    Math.round(c.temperature_2m),
    feelsLike:      Math.round(c.apparent_temperature),
    humidity:       c.relative_humidity_2m,
    windSpeed:      Math.round(c.wind_speed_10m),
    windDirection:  c.wind_direction_10m,
    pressure:       Math.round(c.surface_pressure),
    visibility:     c.visibility ? Math.round(c.visibility / 1000) : null,
    uvIndex:        c.uv_index,
    cloudCover:     c.cloud_cover,
    precipitation:  c.precipitation,
    isDay,
    weatherCode:    c.weather_code,
    description:    wmo.label,
    // Store BOTH so WeatherIcon can pick the right one at render time
    dayIcon:        wmo.dayIcon,
    nightIcon:      wmo.nightIcon,
    // iconKey is a convenience alias kept for backward compat — always current
    iconKey:        isDay ? wmo.dayIcon : wmo.nightIcon,
    sunriseStr,
    sunsetStr,
    time:           c.time,
    timezone:       raw.timezone,
    tzAbbr:         raw.timezone_abbreviation,
  };
}

/**
 * Transform hourly forecast — next 24 hours from now.
 * Each hour carries its own sunrise/sunset-accurate isDay value.
 */
export function transformHourlyForecast(raw) {
  const h    = raw.hourly;
  const now  = new Date(raw.current.time);
  const daily = raw.daily;

  return h.time.map((t, i) => {
    // Match this hour to the correct day's sunrise/sunset
    const hourDate = new Date(t);
    const dayIdx   = daily?.time?.findIndex(dt => dt === hourDate.toISOString().slice(0, 10)) ?? -1;
    const sunrise  = dayIdx >= 0 ? daily.sunrise?.[dayIdx] : null;
    const sunset   = dayIdx >= 0 ? daily.sunset?.[dayIdx]  : null;

    // For past/future hours use the stored is_day from API, but cross-check with
    // real sunrise/sunset so live hours are always correct
    const apiIsDay = h.is_day?.[i];
    const isDay    = resolveIsDay(apiIsDay, sunrise, sunset);
    const wmo      = WMO_CODES[h.weather_code[i]] || { label: 'Unknown', dayIcon: 'cloud', nightIcon: 'cloud-moon' };

    return {
      time:          hourDate,
      temperature:   Math.round(h.temperature_2m[i]),
      feelsLike:     Math.round(h.apparent_temperature[i]),
      precipProb:    h.precipitation_probability[i],
      precipitation: h.precipitation[i],
      weatherCode:   h.weather_code[i],
      description:   wmo.label,
      dayIcon:       wmo.dayIcon,
      nightIcon:     wmo.nightIcon,
      iconKey:       isDay ? wmo.dayIcon : wmo.nightIcon,
      windSpeed:     Math.round(h.wind_speed_10m[i]),
      visibility:    h.visibility ? Math.round(h.visibility[i] / 1000) : null,
      uvIndex:       h.uv_index[i],
      isDay,
    };
  }).filter(h => h.time >= now).slice(0, 24);
}

/**
 * Transform daily forecast. Daily summary always uses daytime icon.
 */
export function transformDailyForecast(raw) {
  const d = raw.daily;
  return d.time.map((t, i) => {
    const wmo = WMO_CODES[d.weather_code[i]] || { label: 'Unknown', dayIcon: 'cloud', nightIcon: 'cloud-moon' };
    return {
      date:         new Date(t),
      weatherCode:  d.weather_code[i],
      description:  wmo.label,
      dayIcon:      wmo.dayIcon,
      nightIcon:    wmo.nightIcon,
      iconKey:      wmo.dayIcon, // daily summary always daytime
      tempMax:      Math.round(d.temperature_2m_max[i]),
      tempMin:      Math.round(d.temperature_2m_min[i]),
      feelsMax:     Math.round(d.apparent_temperature_max[i]),
      feelsMin:     Math.round(d.apparent_temperature_min[i]),
      sunrise:      new Date(d.sunrise[i]),
      sunset:       new Date(d.sunset[i]),
      sunriseStr:   d.sunrise[i],
      sunsetStr:    d.sunset[i],
      precipSum:    d.precipitation_sum[i],
      precipProb:   d.precipitation_probability_max[i],
      windSpeedMax: Math.round(d.wind_speed_10m_max[i]),
      uvIndexMax:   d.uv_index_max[i],
    };
  });
}

export function transformAirQuality(raw) {
  if (!raw?.current) return null;
  const c   = raw.current;
  const aqi = c.european_aqi;
  return {
    aqi,
    aqiLabel: getAQILabel(aqi),
    aqiColor: getAQIColor(aqi),
    pm25: c.pm2_5, pm10: c.pm10,
    co:   c.carbon_monoxide, no2: c.nitrogen_dioxide, o3: c.ozone,
  };
}

// ─── Unit conversions ──────────────────────────────────────────────
export function celsiusToFahrenheit(c) { return Math.round(c * 9/5 + 32); }
export function kmhToMph(k)  { return Math.round(k * 0.6214); }
export function kmhToMs(k)   { return Math.round(k / 3.6 * 10) / 10; }

export function formatTemperature(tempC, unit) {
  return unit === 'fahrenheit' ? `${celsiusToFahrenheit(tempC)}°F` : `${tempC}°C`;
}
export function formatWindSpeed(kmh, unit) {
  if (unit === 'mph') return `${kmhToMph(kmh)} mph`;
  if (unit === 'ms')  return `${kmhToMs(kmh)} m/s`;
  return `${kmh} km/h`;
}

function getAQILabel(aqi) {
  if (aqi <= 20) return 'Good'; if (aqi <= 40) return 'Fair';
  if (aqi <= 60) return 'Moderate'; if (aqi <= 80) return 'Poor';
  if (aqi <= 100) return 'Very Poor'; return 'Extremely Poor';
}
function getAQIColor(aqi) {
  if (aqi <= 20) return '#4ade80'; if (aqi <= 40) return '#a3e635';
  if (aqi <= 60) return '#facc15'; if (aqi <= 80) return '#fb923c';
  if (aqi <= 100) return '#f87171'; return '#c084fc';
}

export function formatTime(date, short = false) {
  return date.toLocaleTimeString([], short
    ? { hour: '2-digit', minute: '2-digit', hour12: true }
    : { hour: '2-digit', minute: '2-digit' });
}
export function formatDay(date, short = false) {
  const today    = new Date();
  const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
  if (date.toDateString() === today.toDateString())    return 'Today';
  if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
  return date.toLocaleDateString([], { weekday: short ? 'short' : 'long' });
}
export function getWindDirectionLabel(deg) {
  return ['N','NE','E','SE','S','SW','W','NW'][Math.round(deg / 45) % 8];
}
