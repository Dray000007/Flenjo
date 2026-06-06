import { useState, useEffect, useCallback } from 'react';
import { fetchForecast, fetchAirQuality } from '@/services/weatherService';
import {
  transformCurrentWeather,
  transformHourlyForecast,
  transformDailyForecast,
  transformAirQuality,
} from '@/utils/weatherUtils';

export function useWeather(location) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const load = useCallback(async (loc) => {
    if (!loc) return;
    setLoading(true);
    setError(null);
    try {
      const [forecast, airQuality] = await Promise.allSettled([
        fetchForecast(loc.lat, loc.lon),
        fetchAirQuality(loc.lat, loc.lon),
      ]);

      if (forecast.status === 'rejected') throw forecast.reason;

      const raw = forecast.value;
      const aq  = airQuality.status === 'fulfilled' ? airQuality.value : null;

      setData({
        current:  transformCurrentWeather(raw),
        hourly:   transformHourlyForecast(raw),
        daily:    transformDailyForecast(raw),
        airQuality: transformAirQuality(aq),
        location: loc,
        fetchedAt: new Date(),
      });
    } catch (err) {
      setError(err.message || 'Failed to load weather data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(location); }, [location, load]);

  const refresh = useCallback(() => load(location), [location, load]);

  return { data, loading, error, refresh };
}
