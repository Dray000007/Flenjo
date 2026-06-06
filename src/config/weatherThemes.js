/**
 * Flenjo Weather Theme Configuration
 * Maps WMO weather codes + time-of-day to weather background theme names.
 */

export const WEATHER_THEMES = {
  CLEAR_DAY:       'clear-day',
  GOLDEN_SUNRISE:  'golden-sunrise',
  ORANGE_SUNSET:   'orange-sunset',
  SUMMER_DAY:      'summer-day',
  NIGHT_STARS:     'night-stars',
  FULL_MOON:       'full-moon',
  PARTLY_CLOUDY:   'partly-cloudy',
  FAST_CLOUDS:     'fast-clouds',
  HEAVY_CLOUD:     'heavy-cloud',
  LIGHT_RAIN:      'light-rain',
  MODERATE_RAIN:   'moderate-rain',
  HEAVY_RAIN:      'heavy-rain',
  THUNDERSTORM:    'thunderstorm',
  SNOWFALL:        'snowfall',
  BLIZZARD:        'blizzard',
  FOGGY:           'foggy',
  MISTY:           'misty',
  WINDY:           'windy',
  TROPICAL:        'tropical',
  RAINBOW:         'rainbow',
  AURORA:          'aurora',
  GALAXY:          'galaxy',
  FIREFLIES:       'fireflies',
  FLOATING_CLOUDS: 'floating-clouds',
};

/**
 * Resolve the correct theme from current conditions.
 */
export function resolveWeatherTheme(wmoCode, isDay, period = 'day', temp = 15, windSpeed = 0) {
  if (period === 'sunrise') return WEATHER_THEMES.GOLDEN_SUNRISE;
  if (period === 'sunset')  return WEATHER_THEMES.ORANGE_SUNSET;

  if ([95, 96, 99].includes(wmoCode))              return WEATHER_THEMES.THUNDERSTORM;
  if ([75, 86].includes(wmoCode))                  return WEATHER_THEMES.BLIZZARD;
  if ([71, 73, 77, 85].includes(wmoCode))          return WEATHER_THEMES.SNOWFALL;
  if ([82].includes(wmoCode))                      return WEATHER_THEMES.HEAVY_RAIN;
  if ([61, 63, 65, 80, 81].includes(wmoCode))      return WEATHER_THEMES.MODERATE_RAIN;
  if ([51, 53, 55].includes(wmoCode))              return WEATHER_THEMES.LIGHT_RAIN;
  if ([45].includes(wmoCode))                      return WEATHER_THEMES.FOGGY;
  if ([48].includes(wmoCode))                      return WEATHER_THEMES.MISTY;
  if (windSpeed >= 40 && [0,1,2,3].includes(wmoCode)) return WEATHER_THEMES.WINDY;
  if (wmoCode === 3)                               return WEATHER_THEMES.HEAVY_CLOUD;
  if (wmoCode === 2) return isDay ? WEATHER_THEMES.PARTLY_CLOUDY : WEATHER_THEMES.FLOATING_CLOUDS;
  if (wmoCode === 1) {
    if (!isDay) return WEATHER_THEMES.NIGHT_STARS;
    if (temp >= 26) return WEATHER_THEMES.SUMMER_DAY;
    return WEATHER_THEMES.CLEAR_DAY;
  }
  if (!isDay) return WEATHER_THEMES.NIGHT_STARS;
  if (temp >= 26) return WEATHER_THEMES.SUMMER_DAY;
  return WEATHER_THEMES.CLEAR_DAY;
}

export function getTimePeriod(sunriseStr, sunsetStr) {
  if (!sunriseStr || !sunsetStr) {
    const h = new Date().getHours();
    return h >= 6 && h < 20 ? 'day' : 'night';
  }
  const now     = Date.now();
  const sunrise = new Date(sunriseStr).getTime();
  const sunset  = new Date(sunsetStr).getTime();
  if (now >= sunrise - 20*60000 && now <= sunrise + 40*60000) return 'sunrise';
  if (now >= sunset  - 40*60000 && now <= sunset  + 20*60000) return 'sunset';
  if (now > sunrise && now < sunset) return 'day';
  return 'night';
}
