import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shirt, Car, Heart, Zap } from 'lucide-react';
import { generateRecommendations } from '@/utils/recommendationEngine';

const TABS = [
  { key: 'clothing', label: 'Clothing',   Icon: Shirt },
  { key: 'travel',   label: 'Travel',     Icon: Car   },
  { key: 'health',   label: 'Health',     Icon: Heart },
  { key: 'activity', label: 'Activities', Icon: Zap   },
];

export default function RecommendationCards({ current, hourly, airQuality }) {
  const [activeTab, setActiveTab] = useState('clothing');
  const recs  = generateRecommendations(current, hourly, airQuality);
  const items = recs[activeTab] || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card p-5"
    >
      <h2 className="font-display font-600 text-sm uppercase tracking-wider mb-4"
        style={{ color: 'var(--text-primary)' }}>Smart Recommendations</h2>

      {/* Tabs */}
      <div className="flex gap-1.5 mb-4 flex-wrap">
        {TABS.map(({ key, label, Icon }) => {
          const count  = recs[key]?.length || 0;
          const active = activeTab === key;
          return (
            <button key={key} onClick={() => setActiveTab(key)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border"
              style={active
                ? { background: 'color-mix(in srgb, var(--accent-1) 14%, transparent)',
                    color: 'var(--accent-1)',
                    borderColor: 'color-mix(in srgb, var(--accent-1) 30%, transparent)' }
                : { color: 'var(--text-muted)',
                    borderColor: 'var(--border-subtle)' }
              }
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
              {count > 0 && (
                <span className="rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-bold"
                  style={{ background: active ? 'rgba(255,255,255,0.2)' : 'var(--bg-card)' }}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Items */}
      <AnimatePresence mode="wait">
        <motion.div key={activeTab}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {items.length === 0 ? (
            <p className="text-sm py-4 text-center" style={{ color: 'var(--text-muted)' }}>
              No {activeTab} recommendations for current conditions.
            </p>
          ) : (
            items.map((item, i) => (
              <motion.div key={item.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-start gap-3 py-2.5"
                style={{ borderBottom: i < items.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}
              >
                <span className="text-xl leading-none mt-0.5">{item.icon}</span>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {item.advice}
                </p>
              </motion.div>
            ))
          )}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
