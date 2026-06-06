import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import WeatherIcon from '@/components/ui/WeatherIcon';
import { formatTemperature, formatTime } from '@/utils/weatherUtils';
import { useApp } from '@/context/AppContext';

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="glass-card px-3 py-2 text-xs rounded-xl">
      <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{formatTime(d.timeObj, true)}</p>
      <p style={{ color: 'var(--accent-1)' }}>{d.temp}°</p>
      {d.precipProb > 0 && <p style={{ color: 'var(--accent-3)' }}>💧 {d.precipProb}%</p>}
    </div>
  );
}

export default function HourlyForecast({ hourly }) {
  const { state } = useApp();
  const { units } = state;

  const chartData = hourly.slice(0, 24).map(h => ({
    timeLabel: formatTime(h.time, true),
    timeObj:   h.time,
    temp:      units.temperature === 'fahrenheit'
      ? Math.round(h.temperature * 9/5 + 32)
      : h.temperature,
    precipProb: h.precipProb,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-card p-5"
    >
      <h2 className="font-display font-600 text-sm uppercase tracking-wider mb-4"
        style={{ color: 'var(--text-primary)' }}>Hourly Forecast</h2>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {hourly.slice(0, 12).map((h, i) => (
          <div key={i}
            className="flex flex-col items-center gap-1.5 min-w-[56px] rounded-xl p-2.5 transition-colors"
            style={{ background: 'var(--bg-card)' }}
          >
            <p className="text-xs whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
              {i === 0 ? 'Now' : formatTime(h.time, true)}
            </p>
            {/* Pass all icon data for render-time day/night resolution */}
            <WeatherIcon
              dayIcon={h.dayIcon}
              nightIcon={h.nightIcon}
              iconKey={h.iconKey}
              isDay={h.isDay}
              sunriseStr={h.sunriseStr}
              sunsetStr={h.sunsetStr}
              className="w-5 h-5"
              colored
            />
            <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              {formatTemperature(h.temperature, units.temperature).replace('°C','°').replace('°F','°')}
            </p>
            {h.precipProb > 10 && (
              <p className="text-xs" style={{ color: 'var(--accent-3)' }}>{h.precipProb}%</p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 h-[72px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: 4 }}>
            <defs>
              <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="var(--accent-1)" stopOpacity={0.35} />
                <stop offset="95%" stopColor="var(--accent-1)" stopOpacity={0}    />
              </linearGradient>
            </defs>
            <XAxis dataKey="timeLabel" hide />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="temp"
              stroke="var(--accent-1)" strokeWidth={2}
              fill="url(#tempGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
