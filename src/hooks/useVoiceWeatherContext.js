/**
 * useVoiceWeatherContext
 * Normalises live weather data into the flat object
 * expected by voiceResponseEngine.generateVoiceResponse().
 */

import { useMemo } from 'react';
import { useApp } from '@/context/AppContext';

export function useVoiceWeatherContext(weatherData) {
  const { state } = useApp();

  return useMemo(() => {
    if (!weatherData) return null;
    const { current, hourly, daily, airQuality, location } = weatherData;

    const maxPrecipProb = Math.max(...(hourly.slice(0, 6).map(h => h.precipProb ?? 0)), 0);

    return {
      locationName:  location?.displayName || location?.name || 'Unknown',
      temperature:   current.temperature,
      feelsLike:     current.feelsLike,
      description:   current.description,
      humidity:      current.humidity,
      windSpeed:     current.windSpeed,
      visibility:    current.visibility,
      uvIndex:       current.uvIndex ?? 0,
      cloudCover:    current.cloudCover,
      isDay:         current.isDay,
      weatherCode:   current.weatherCode,
      maxPrecipProb,
      aqiLabel:      airQuality?.aqiLabel || null,
      // Pass today's high/low so {high} and {low} template vars resolve
      daily:         daily?.[0] || null,
    };
  }, [weatherData, state.units]);
}
