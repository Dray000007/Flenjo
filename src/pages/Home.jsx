import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CloudOff, Bookmark, BookmarkCheck } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { useWeather } from '@/hooks/useWeather';
import { useSavedLocations } from '@/hooks/useSavedLocations';
import { useVoiceWeatherContext } from '@/hooks/useVoiceWeatherContext';
import LocationSearch from '@/components/ui/LocationSearch';
import CurrentWeatherCard from '@/components/weather/CurrentWeatherCard';
import HourlyForecast from '@/components/weather/HourlyForecast';
import WeeklyForecast from '@/components/weather/WeeklyForecast';
import AirQualityCard from '@/components/weather/AirQualityCard';
import RecommendationCards from '@/components/recommendations/RecommendationCards';
import WeatherScores from '@/components/scores/WeatherScores';

function Skeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {[48, 40, 64].map((h, i) => (
        <div key={i} className="glass-card rounded-2xl" style={{ height: `${h * 4}px`, background: 'var(--bg-card)' }} />
      ))}
    </div>
  );
}

export default function Home() {
  const { state, dispatch } = useApp();
  const { data, loading, error, refresh } = useWeather(state.currentLocation);
  const { saveLocation, removeLocation, isSaved } = useSavedLocations();
  const voiceWeatherContext = useVoiceWeatherContext(data);
  const outletCtx = useOutletContext();

  // Push both voice context AND full weather data up to RootLayout
  useEffect(() => {
    outletCtx?.setVoiceWeatherCtx?.(voiceWeatherContext);
    outletCtx?.setWeatherData?.(data);
  }, [voiceWeatherContext, data, outletCtx]);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }} className="space-y-5">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl lg:text-4xl font-700" style={{ color: 'var(--text-primary)' }}>
            {greeting()} {data ? '☀️' : '🌤️'}
          </h1>
          {data ? (
            <div className="flex items-center gap-2 mt-1">
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{data.location.displayName}</p>
              <button
                onClick={() => isSaved(data.location.id) ? removeLocation(data.location.id) : saveLocation(data.location)}
                className="cursor-pointer transition-colors"
                style={{ color: isSaved(data.location.id) ? 'var(--accent-1)' : 'var(--text-muted)' }}
                title={isSaved(data.location.id) ? 'Unsave' : 'Save location'}
              >
                {isSaved(data.location.id)
                  ? <BookmarkCheck className="w-4 h-4" />
                  : <Bookmark className="w-4 h-4" />
                }
              </button>
            </div>
          ) : (
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Search a city to get started</p>
          )}
        </div>
        <LocationSearch onSelect={loc => dispatch({ type: 'SET_LOCATION', payload: loc })} />
      </div>

      {error && (
        <div className="glass-card p-4 flex items-center gap-3" style={{ borderColor: 'rgba(248,113,113,0.3)' }}>
          <AlertCircle className="w-5 h-5 shrink-0" style={{ color: '#f87171' }} />
          <p className="text-sm" style={{ color: '#fca5a5' }}>{error}</p>
        </div>
      )}

      {loading && <Skeleton />}

      {!loading && !data && !error && (
        <div className="glass-card p-12 flex flex-col items-center gap-4">
          <CloudOff className="w-12 h-12" style={{ color: 'var(--text-muted)' }} />
          <div className="text-center">
            <p className="font-medium" style={{ color: 'var(--text-primary)' }}>No location selected</p>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              Search for a city or use the GPS button
            </p>
          </div>
        </div>
      )}

      {!loading && data && (
        <>
          <CurrentWeatherCard current={data.current} daily={data.daily} onRefresh={refresh} />
          <div className="grid lg:grid-cols-2 gap-5">
            <HourlyForecast hourly={data.hourly} />
            <WeeklyForecast daily={data.daily} />
          </div>
          {data.airQuality && <AirQualityCard airQuality={data.airQuality} />}
          <WeatherScores current={data.current} hourly={data.hourly} />
          <RecommendationCards current={data.current} hourly={data.hourly} airQuality={data.airQuality} />
        </>
      )}
    </motion.div>
  );
}
