import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Volume2, Check } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useApp } from '@/context/AppContext';
import { useVoice } from '@/context/VoiceContext';
import { themeConfig } from '@/config/theme';
import { WEATHER_BACKGROUNDS } from '@/config/weatherBackgrounds';
import { VOICE_ENABLED, STT_PROVIDER, TTS_PROVIDER } from '@/config/voice';

// ─── Photo preview inside each theme card ────────────────────────
// Maps UI theme keys to a representative weather background photo
const THEME_PHOTO_MAP = {
  dark:       WEATHER_BACKGROUNDS['night-stars']?.thumb,
  midnight:   WEATHER_BACKGROUNDS['galaxy']?.thumb,
  amoled:     WEATHER_BACKGROUNDS['night-stars']?.thumb,
  cyberpunk:  WEATHER_BACKGROUNDS['thunderstorm']?.thumb,
  'deep-sea': WEATHER_BACKGROUNDS['floating-clouds']?.thumb,
  volcanic:   WEATHER_BACKGROUNDS['orange-sunset']?.thumb,
  forest:     WEATHER_BACKGROUNDS['misty']?.thumb,
  aurora:     WEATHER_BACKGROUNDS['aurora']?.thumb,
  desert:     WEATHER_BACKGROUNDS['summer-day']?.thumb,
  lavender:   WEATHER_BACKGROUNDS['full-moon']?.thumb,
  light:      WEATHER_BACKGROUNDS['clear-day']?.thumb,
  arctic:     WEATHER_BACKGROUNDS['blizzard']?.thumb,
  sakura:     WEATHER_BACKGROUNDS['golden-sunrise']?.thumb,
  sand:       WEATHER_BACKGROUNDS['tropical']?.thumb,
  neon:       WEATHER_BACKGROUNDS['fireflies']?.thumb,
  'rose-gold':WEATHER_BACKGROUNDS['rainbow']?.thumb,
  terminal:   WEATHER_BACKGROUNDS['fireflies']?.thumb,
  ocean:      WEATHER_BACKGROUNDS['heavy-rain']?.thumb,
};

function MiniCanvas({ themeKey }) {
  const src = THEME_PHOTO_MAP[themeKey] || WEATHER_BACKGROUNDS['night-stars']?.thumb;
  return (
    <div className="w-full h-[72px] rounded-xl overflow-hidden">
      <img
        src={src}
        alt={themeKey}
        loading="lazy"
        className="w-full h-full object-cover"
        style={{ display: 'block' }}
      />
    </div>
  );
}

// ─── ThemeCard ────────────────────────────────────────────────────
function ThemeCard({ themeKey, config, isActive, onSelect }) {
  return (
    <motion.button onClick={() => onSelect(themeKey)}
      whileTap={{ scale: 0.95 }} whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
      className="relative flex flex-col gap-2 p-2 cursor-pointer text-left w-full"
      style={{
        background:    isActive ? 'color-mix(in srgb, var(--accent-1) 14%, transparent)' : 'var(--bg-card)',
        border:        isActive ? '1.5px solid var(--accent-1)' : '1.5px solid var(--border-card)',
        borderRadius:  'var(--card-radius, 16px)',
        backdropFilter:'blur(var(--card-blur, 16px))',
      }}
    >
      <div className="overflow-hidden rounded-xl">
        <MiniCanvas themeKey={themeKey} />
      </div>
      <div className="px-1 pb-1">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-600 leading-tight"
              style={{ color: isActive ? 'var(--accent-1)' : 'var(--text-primary)' }}>
              {config.emoji} {config.label}
            </p>
            <p className="text-[10px] mt-0.5 leading-tight"
              style={{ color: 'var(--text-muted)' }}>
              {config.description}
            </p>
          </div>
          <AnimatePresence>
            {isActive && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 ml-1"
                style={{ background: 'var(--accent-1)' }}>
                <Check className="w-3 h-3" style={{ color: 'var(--bg-card)' }} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.button>
  );
}

// ─── Shared form helpers ─────────────────────────────────────────
function Section({ title, icon: Icon, children, badge }) {
  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center gap-2">
        {Icon && <Icon className="w-4 h-4" style={{ color:'var(--accent-2)' }} />}
        <h2 className="font-display text-base font-600" style={{ color:'var(--text-primary)' }}>{title}</h2>
        {badge && <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
          style={{ background:'color-mix(in srgb,var(--accent-1) 15%,transparent)', color:'var(--accent-1)',
                   border:'1px solid color-mix(in srgb,var(--accent-1) 25%,transparent)' }}>{badge}</span>}
      </div>
      {children}
    </div>
  );
}

function OptionRow({ label, options, value, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm" style={{ color:'var(--text-secondary)' }}>{label}</span>
      <div className="flex gap-1 rounded-lg p-1" style={{ background:'var(--bg-card)' }}>
        {options.map(o => (
          <button key={o.value} onClick={() => onChange(o.value)}
            className="px-3 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer"
            style={value===o.value ? { background:'var(--accent-1)', color:'#000' } : { color:'var(--text-muted)' }}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Toggle({ value, onChange }) {
  return (
    <button onClick={() => onChange(!value)}
      className="relative w-11 h-6 rounded-full transition-all duration-300 cursor-pointer"
      style={{ background: value ? 'var(--accent-1)' : 'var(--border-card)' }}>
      <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-300 ${value?'left-[22px]':'left-0.5'}`} />
    </button>
  );
}

// ─── Page ─────────────────────────────────────────────────────────
export default function Settings() {
  const { theme, setTheme } = useTheme();
  const { state, dispatch } = useApp();
  const { state: vs, updateSettings } = useVoice();

  return (
    <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
      transition={{ duration:0.5 }} className="space-y-6 max-w-3xl">

      <div>
        <h1 className="font-display text-3xl lg:text-4xl font-700" style={{ color:'var(--text-primary)' }}>Settings</h1>
        <p className="mt-1 text-sm" style={{ color:'var(--text-muted)' }}>Customise your Flenjo experience</p>
      </div>

      {/* Theme picker */}
      <Section title="Theme">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {Object.entries(themeConfig).map(([key, cfg]) => (
            <ThemeCard key={key} themeKey={key} config={cfg} isActive={theme===key} onSelect={setTheme} />
          ))}
        </div>
      </Section>

      {/* Units */}
      <Section title="Units">
        <OptionRow label="Temperature" value={state.units.temperature}
          onChange={v => dispatch({ type:'SET_UNITS', payload:{ temperature:v }})}
          options={[{ value:'celsius', label:'°C' },{ value:'fahrenheit', label:'°F' }]} />
        <OptionRow label="Wind Speed" value={state.units.windSpeed}
          onChange={v => dispatch({ type:'SET_UNITS', payload:{ windSpeed:v }})}
          options={[{ value:'kmh', label:'km/h' },{ value:'mph', label:'mph' },{ value:'ms', label:'m/s' }]} />
      </Section>

      {/* Display */}
      <Section title="Display">
        {[
          { key:'showAirQuality',      label:'Air Quality Index'     },
          { key:'showRecommendations', label:'Smart Recommendations' },
          { key:'showScores',          label:'Activity Scores'       },
        ].map(({ key, label }) => (
          <div key={key} className="flex items-center justify-between">
            <span className="text-sm" style={{ color:'var(--text-secondary)' }}>{label}</span>
            <Toggle value={state.preferences[key]}
              onChange={v => dispatch({ type:'SET_PREFERENCES', payload:{ [key]:v }})} />
          </div>
        ))}
      </Section>

      {/* Voice */}
      <Section title="Voice Assistant" icon={Mic} badge={VOICE_ENABLED ? 'Active':'Disabled'}>
        {VOICE_ENABLED ? (
          <>
            {[
              { key:'enabled',        label:'Enable voice'        },
              { key:'autoPlay',       label:'Auto-play responses' },
              { key:'showTranscript', label:'Show transcript'     },
              { key:'preferFemale',   label:'Prefer female voice' },
            ].map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-sm" style={{ color:'var(--text-secondary)' }}>{label}</span>
                <Toggle value={vs.settings[key]} onChange={v => updateSettings({ [key]:v })} />
              </div>
            ))}
            <div className="mt-2 pt-4 space-y-2" style={{ borderTop:'1px solid var(--border-subtle)' }}>
              <p className="text-xs font-medium uppercase tracking-wider" style={{ color:'var(--text-muted)' }}>Providers</p>
              {[
                { icon:Mic,    label:'Speech-to-Text', value:STT_PROVIDER },
                { icon:Volume2,label:'Text-to-Speech', value:TTS_PROVIDER },
              ].map(({ icon:Icon, label, value }) => (
                <div key={label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs" style={{ color:'var(--text-secondary)' }}>
                    <Icon className="w-3.5 h-3.5" style={{ color:'var(--accent-2)' }} />{label}
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-md font-mono"
                    style={{ background:'var(--bg-card)', color:'var(--text-secondary)' }}>{value}</span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="py-2 space-y-3">
            <p className="text-sm" style={{ color:'var(--text-secondary)' }}>Voice assistant is currently disabled.</p>
            <div className="rounded-xl p-3 space-y-1.5 text-xs"
              style={{ background:'color-mix(in srgb,var(--accent-1) 8%,transparent)',
                       border:'1px solid color-mix(in srgb,var(--accent-1) 20%,transparent)',
                       color:'var(--text-muted)' }}>
              <p className="font-medium mb-2" style={{ color:'var(--accent-1)' }}>To enable:</p>
              <p>1. Set <code style={{ color:'var(--accent-2)' }}>VOICE_ENABLED = true</code> in <code>config/voice.js</code></p>
              <p>2. No API keys required — uses browser Web Speech API</p>
            </div>
          </div>
        )}
      </Section>

      <p className="text-xs text-center" style={{ color:'var(--text-muted)' }}>Flenjo v0.1.0</p>
    </motion.div>
  );
}
