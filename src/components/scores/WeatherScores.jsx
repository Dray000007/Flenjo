import { motion } from 'framer-motion';
import { generateScores } from '@/utils/scoreEngine';

function ScoreCard({ item, index }) {
  const radius = 28;
  const circ   = 2 * Math.PI * radius;
  const offset = circ - (item.score / 100) * circ;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="glass-card p-4 flex flex-col items-center gap-2 text-center"
    >
      <div className="relative w-16 h-16">
        <svg width="64" height="64" viewBox="0 0 64 64" className="-rotate-90">
          <circle cx="32" cy="32" r={radius} fill="none"
            stroke="var(--border-card)" strokeWidth="5" />
          <motion.circle cx="32" cy="32" r={radius}
            fill="none"
            stroke={item.color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, delay: 0.3 + index * 0.06, ease: 'easeOut' }}
            style={{ filter: `drop-shadow(0 0 6px ${item.color}55)` }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display font-700 text-lg leading-none"
            style={{ color: 'var(--text-primary)' }}>{item.score}</span>
        </div>
      </div>

      <span className="text-xl">{item.icon}</span>
      <div>
        <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{item.label}</p>
        <p className="text-xs mt-0.5 font-medium" style={{ color: item.scoreColor }}>{item.scoreLabel}</p>
      </div>
    </motion.div>
  );
}

export default function WeatherScores({ current, hourly }) {
  const scores = generateScores(current, hourly);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      className="glass-card p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-600 text-sm uppercase tracking-wider"
          style={{ color: 'var(--text-primary)' }}>Activity Scores</h2>
        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
          Based on current + next 6h forecast
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {scores.map((item, i) => <ScoreCard key={item.id} item={item} index={i} />)}
      </div>
    </motion.div>
  );
}
