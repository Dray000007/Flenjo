import { motion } from 'framer-motion';
import { Droplets, Wind, Eye, Gauge, RefreshCw } from 'lucide-react';
import WeatherIcon from '@/components/ui/WeatherIcon';
import { formatTemperature, formatWindSpeed, formatTime, getWindDirectionLabel } from '@/utils/weatherUtils';
import { useApp } from '@/context/AppContext';

function StatPill({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-2 rounded-xl px-3 py-2" style={{ background: 'var(--bg-card)' }}>
      <Icon className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-2)' }} />
      <div>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</p>
        <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{value}</p>
      </div>
    </div>
  );
}

const uvLabel = uv => {
  if (uv <= 2) return 'Low'; if (uv <= 5) return 'Moderate';
  if (uv <= 7) return 'High'; if (uv <= 10) return 'Very High'; return 'Extreme';
};

export default function CurrentWeatherCard({ current, daily, onRefresh }) {
  const { state } = useApp();
  const { units } = state;
  const today = daily?.[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card p-6 relative overflow-hidden"
    >
      <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'var(--accent-glow)' }} />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{current.description}</p>
            <div className="flex items-end gap-3 mt-1">
              <span className="font-display text-7xl font-300 leading-none" style={{ color: 'var(--text-primary)' }}>
                {formatTemperature(current.temperature, units.temperature).replace('°C','').replace('°F','')}
              </span>
              <span className="font-display text-3xl mb-2" style={{ color: 'var(--text-muted)' }}>
                {units.temperature === 'celsius' ? '°C' : '°F'}
              </span>
            </div>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              Feels like {formatTemperature(current.feelsLike, units.temperature)}
            </p>
            {today && (
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                H:{formatTemperature(today.tempMax, units.temperature)} · L:{formatTemperature(today.tempMin, units.temperature)}
              </p>
            )}
          </div>
          <div className="flex flex-col items-end gap-2">
            {/* Pass sunrise/sunset + both icon variants — re-derived at render time */}
            <WeatherIcon
              dayIcon={current.dayIcon}
              nightIcon={current.nightIcon}
              iconKey={current.iconKey}
              isDay={current.isDay}
              sunriseStr={current.sunriseStr || today?.sunriseStr}
              sunsetStr={current.sunsetStr  || today?.sunsetStr}
              className="w-16 h-16 animate-float"
              colored
            />
            <button onClick={onRefresh}
              className="transition-colors cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
              title="Refresh">
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <StatPill icon={Droplets} label="Humidity"   value={`${current.humidity}%`} />
          <StatPill icon={Wind}     label="Wind"       value={`${formatWindSpeed(current.windSpeed, units.windSpeed)} ${getWindDirectionLabel(current.windDirection)}`} />
          <StatPill icon={Eye}      label="Visibility" value={current.visibility != null ? `${current.visibility} km` : 'N/A'} />
          <StatPill icon={Gauge}    label="UV Index"   value={`${current.uvIndex ?? 'N/A'} · ${uvLabel(current.uvIndex)}`} />
        </div>

        {today && (
          <div className="flex gap-4 mt-3 text-xs" style={{ color: 'var(--text-muted)' }}>
            <span>🌅 {formatTime(today.sunrise, true)}</span>
            <span>🌇 {formatTime(today.sunset,  true)}</span>
            <span className="ml-auto" style={{ color: 'var(--text-muted)' }}>
              Updated {formatTime(new Date(), true)}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
