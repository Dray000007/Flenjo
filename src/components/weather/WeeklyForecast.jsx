import { motion } from 'framer-motion';
import WeatherIcon from '@/components/ui/WeatherIcon';
import { formatTemperature, formatDay } from '@/utils/weatherUtils';
import { useApp } from '@/context/AppContext';

export default function WeeklyForecast({ daily }) {
  const { state } = useApp();
  const { units } = state;

  const allTemps  = daily.flatMap(d => [d.tempMax, d.tempMin]);
  const globalMin = Math.min(...allTemps);
  const globalMax = Math.max(...allTemps);
  const range     = globalMax - globalMin || 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="glass-card p-5"
    >
      <h2 className="font-display font-600 text-sm uppercase tracking-wider mb-3"
        style={{ color: 'var(--text-primary)' }}>7-Day Forecast</h2>

      <div className="space-y-1">
        {daily.map((day, i) => {
          const minPct = ((day.tempMin - globalMin) / range) * 100;
          const maxPct = ((day.tempMax - globalMin) / range) * 100;

          return (
            <div key={i}
              className="grid grid-cols-[80px_32px_1fr_100px] items-center gap-3 px-2 py-2 rounded-xl transition-colors"
              style={{ ':hover': { background: 'var(--bg-card)' } }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card)'}
              onMouseLeave={e => e.currentTarget.style.background = ''}
            >
              <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                {formatDay(day.date, true)}
              </span>

              {/* Daily summary — always daytime icon */}
              <WeatherIcon
                dayIcon={day.dayIcon}
                nightIcon={day.nightIcon}
                iconKey={day.iconKey}
                isDay={true}
                className="w-5 h-5"
                colored
              />

              <div className="relative h-1.5 rounded-full" style={{ background: 'var(--border-card)' }}>
                <div className="absolute top-0 h-full rounded-full"
                  style={{
                    left:       `${minPct}%`,
                    width:      `${maxPct - minPct}%`,
                    background: `linear-gradient(to right, var(--accent-2), var(--accent-1))`,
                  }}
                />
              </div>

              <div className="flex justify-between text-sm">
                <span style={{ color: 'var(--text-muted)' }}>
                  {formatTemperature(day.tempMin, units.temperature).replace('°C','°').replace('°F','°')}
                </span>
                <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                  {formatTemperature(day.tempMax, units.temperature).replace('°C','°').replace('°F','°')}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
