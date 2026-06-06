import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, Trash2, Navigation } from 'lucide-react';
import { fetchForecast } from '@/services/weatherService';
import { transformCurrentWeather } from '@/utils/weatherUtils';
import WeatherIcon from '@/components/ui/WeatherIcon';
import { useApp } from '@/context/AppContext';

export default function LocationCard({ location, isDefault, onSetDefault, onRemove, onSelect, index }) {
  const [weather, setWeather] = useState(null);
  const { state } = useApp();

  useEffect(() => {
    fetchForecast(location.lat, location.lon)
      .then(raw => setWeather(transformCurrentWeather(raw)))
      .catch(() => {});
  }, [location.lat, location.lon]);

  const unit = state.units.temperature;
  const temp = weather
    ? (unit === 'fahrenheit'
        ? Math.round(weather.temperature * 9/5 + 32) + '°F'
        : weather.temperature + '°C')
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      onClick={() => onSelect(location)}
      className="glass-card p-5 flex items-center gap-4 group cursor-pointer transition-all"
    >
      <button
        onClick={e => { e.stopPropagation(); onSetDefault(location.id); }}
        className="p-1.5 rounded-lg transition-colors cursor-pointer shrink-0"
        style={{ color: isDefault ? 'var(--accent-1)' : 'var(--text-muted)' }}
        title={isDefault ? 'Default location' : 'Set as default'}
      >
        <Star className="w-4 h-4" fill={isDefault ? 'var(--accent-1)' : 'none'} />
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-2)' }} />
          <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>{location.name}</p>
          {isDefault && (
            <span className="text-[10px] px-2 py-0.5 rounded-full shrink-0 font-medium"
              style={{ background: 'color-mix(in srgb, var(--accent-1) 15%, transparent)',
                       color: 'var(--accent-1)',
                       border: '1px solid color-mix(in srgb, var(--accent-1) 25%, transparent)' }}>
              Default
            </span>
          )}
        </div>
        <p className="text-xs mt-0.5 ml-5.5" style={{ color: 'var(--text-muted)' }}>
          {location.admin1 ? `${location.admin1}, ` : ''}{location.country}
        </p>
      </div>

      {weather && (
        <div className="flex items-center gap-2 shrink-0">
          <WeatherIcon
            dayIcon={weather.dayIcon}
            nightIcon={weather.nightIcon}
            iconKey={weather.iconKey}
            isDay={weather.isDay}
            sunriseStr={weather.sunriseStr}
            sunsetStr={weather.sunsetStr}
            className="w-5 h-5"
            colored
          />
          <span className="font-display text-lg font-600" style={{ color: 'var(--text-primary)' }}>{temp}</span>
        </div>
      )}

      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
        <button onClick={e => { e.stopPropagation(); onSelect(location); }}
          className="p-1.5 rounded-lg transition-all cursor-pointer"
          style={{ color: 'var(--text-muted)' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-2)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          title="View weather">
          <Navigation className="w-4 h-4" />
        </button>
        <button onClick={e => { e.stopPropagation(); onRemove(location.id); }}
          className="p-1.5 rounded-lg transition-all cursor-pointer"
          style={{ color: 'var(--text-muted)' }}
          onMouseEnter={e => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.background = 'rgba(248,113,113,0.1)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = ''; }}
          title="Remove">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
