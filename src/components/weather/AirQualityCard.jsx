import { motion } from 'framer-motion';

function AQIStat({ label, value, unit }) {
  return (
    <div className="rounded-xl p-3 text-center" style={{ background: 'var(--bg-card)' }}>
      <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{label}</p>
      <p className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>
        {value != null ? `${value} ${unit}` : 'N/A'}
      </p>
    </div>
  );
}

export default function AirQualityCard({ airQuality }) {
  if (!airQuality) return null;
  const pct = Math.min((airQuality.aqi / 120) * 100, 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card p-5"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display font-600 text-sm uppercase tracking-wider"
          style={{ color: 'var(--text-primary)' }}>Air Quality</h2>
        <span className="text-xs px-2.5 py-1 rounded-full font-medium"
          style={{ background: airQuality.aqiColor + '22', color: airQuality.aqiColor }}>
          {airQuality.aqiLabel}
        </span>
      </div>

      <div className="mb-4">
        <div className="flex items-end justify-between mb-1.5">
          <span className="text-3xl font-display font-600" style={{ color: 'var(--text-primary)' }}>
            {airQuality.aqi}
          </span>
          <span className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>European AQI</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--border-card)' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-full rounded-full"
            style={{ background: airQuality.aqiColor }}
          />
        </div>
        <div className="flex justify-between text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
          <span>Good</span><span>Fair</span><span>Moderate</span><span>Poor</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <AQIStat label="PM2.5" value={airQuality.pm25?.toFixed(1)} unit="μg/m³" />
        <AQIStat label="PM10"  value={airQuality.pm10?.toFixed(1)} unit="μg/m³" />
        <AQIStat label="NO₂"   value={airQuality.no2?.toFixed(1)}  unit="μg/m³" />
        <AQIStat label="O₃"    value={airQuality.o3?.toFixed(1)}   unit="μg/m³" />
      </div>
    </motion.div>
  );
}
