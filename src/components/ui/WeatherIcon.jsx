import {
  Sun, Moon, Cloud, CloudSun, CloudMoon,
  CloudRain, CloudSnow, CloudLightning, CloudDrizzle, CloudFog,
} from 'lucide-react';
import { resolveIsDay } from '@/utils/weatherUtils';

const DAY_MAP = {
  'sun':             Sun,
  'sun-cloud':       CloudSun,
  'cloud-sun':       CloudSun,
  'cloud':           Cloud,
  'cloud-fog':       CloudFog,
  'cloud-drizzle':   CloudDrizzle,
  'cloud-rain':      CloudRain,
  'cloud-snow':      CloudSnow,
  'cloud-lightning': CloudLightning,
};

const NIGHT_MAP = {
  'moon':            Moon,
  'moon-cloud':      CloudMoon,
  'cloud-moon':      CloudMoon,
  'sun':             Moon,
  'sun-cloud':       CloudMoon,
  'cloud-sun':       CloudMoon,
  'cloud':           Cloud,
  'cloud-fog':       CloudFog,
  'cloud-drizzle':   CloudDrizzle,
  'cloud-rain':      CloudRain,
  'cloud-snow':      CloudSnow,
  'cloud-lightning': CloudLightning,
};

// Colour per icon key (used when colored=true)
export const ICON_COLORS = {
  'sun':             'text-yellow-400',
  'sun-cloud':       'text-yellow-300',
  'cloud-sun':       'text-yellow-300',
  'moon':            'text-indigo-200',
  'moon-cloud':      'text-indigo-200',
  'cloud-moon':      'text-indigo-200',
  'cloud':           'text-slate-400',
  'cloud-fog':       'text-slate-400',
  'cloud-drizzle':   'text-sky-400',
  'cloud-rain':      'text-sky-400',
  'cloud-snow':      'text-sky-200',
  'cloud-lightning': 'text-yellow-400',
};

/**
 * WeatherIcon — picks day or night variant at RENDER TIME.
 *
 * Props:
 *  iconKey    – the base icon key (e.g. 'sun', 'cloud-rain')
 *               OR a night key ('moon', 'cloud-moon') stored from previous render
 *  dayIcon    – explicit day key (preferred, avoids ambiguity)
 *  nightIcon  – explicit night key (preferred)
 *  isDay      – boolean from API (used if sunrise/sunset not available)
 *  sunriseStr – ISO string from daily forecast (best accuracy)
 *  sunsetStr  – ISO string from daily forecast (best accuracy)
 *  colored    – whether to apply icon-specific colour class
 */
export default function WeatherIcon({
  iconKey,
  dayIcon,
  nightIcon,
  isDay,
  sunriseStr,
  sunsetStr,
  className = 'w-6 h-6',
  colored = false,
}) {
  // Re-derive isDay at render time so stale cache never shows wrong icon
  const liveIsDay = resolveIsDay(isDay, sunriseStr, sunsetStr);

  // Prefer explicit day/night keys; fall back to iconKey
  const dayKey   = dayIcon   || iconKey || 'sun';
  const nightKey = nightIcon || iconKey || 'moon';
  const key      = liveIsDay ? dayKey : nightKey;

  const map  = liveIsDay ? DAY_MAP : NIGHT_MAP;
  const Icon = map[key] || (liveIsDay ? Sun : Moon);

  const colorClass = colored ? (ICON_COLORS[key] || '') : '';
  return <Icon className={`${className} ${colorClass}`.trim()} />;
}
