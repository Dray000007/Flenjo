import { useState, useCallback } from 'react';
import { getCurrentPosition, reverseGeocode } from '@/services/geocodingService';

export function useGeolocation() {
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const detect = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { lat, lon } = await getCurrentPosition();
      const location = await reverseGeocode(lat, lon);
      return location;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { detect, loading, error };
}
