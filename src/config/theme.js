/**
 * Flenjo Theme Configuration — 18 themes, each genuinely distinct.
 * CSS variables live in index.css under the matching selector.
 * ThemeContext applies the key as a class on <html>.
 */

export const THEMES = {
  // ── Dark family ───────────────────────────────────────────────
  DARK:       'dark',
  MIDNIGHT:   'midnight',
  AMOLED:     'amoled',
  CYBERPUNK:  'cyberpunk',
  DEEP_SEA:   'deep-sea',
  VOLCANIC:   'volcanic',
  // ── Nature ────────────────────────────────────────────────────
  FOREST:     'forest',
  AURORA:     'aurora',
  DESERT:     'desert',
  LAVENDER:   'lavender',
  // ── Light family ─────────────────────────────────────────────
  LIGHT:      'light',
  ARCTIC:     'arctic',
  SAKURA:     'sakura',
  SAND:       'sand',
  // ── High contrast / vivid ─────────────────────────────────────
  NEON:       'neon',
  ROSE_GOLD:  'rose-gold',
  TERMINAL:   'terminal',
  OCEAN:      'ocean',
};

export const DEFAULT_THEME = THEMES.DARK;

export const themeConfig = {
  // ── Dark ──────────────────────────────────────────────────────
  [THEMES.DARK]: {
    label:       'Cosmos',
    description: 'Deep navy with cyan aurora',
    emoji:       '🌌',
    isDark:      true,
  },
  [THEMES.MIDNIGHT]: {
    label:       'Midnight',
    description: 'Pure black with violet nebula',
    emoji:       '🔮',
    isDark:      true,
  },
  [THEMES.AMOLED]: {
    label:       'AMOLED',
    description: 'True black, electric blue',
    emoji:       '⚡',
    isDark:      true,
  },
  [THEMES.CYBERPUNK]: {
    label:       'Cyberpunk',
    description: 'Neon magenta on dark chrome',
    emoji:       '🤖',
    isDark:      true,
  },
  [THEMES.DEEP_SEA]: {
    label:       'Deep Sea',
    description: 'Abyssal teal and bioluminescence',
    emoji:       '🌊',
    isDark:      true,
  },
  [THEMES.VOLCANIC]: {
    label:       'Volcanic',
    description: 'Obsidian black with lava orange',
    emoji:       '🌋',
    isDark:      true,
  },
  // ── Nature ────────────────────────────────────────────────────
  [THEMES.FOREST]: {
    label:       'Forest',
    description: 'Canopy green, earthy depth',
    emoji:       '🌲',
    isDark:      true,
  },
  [THEMES.AURORA]: {
    label:       'Aurora',
    description: 'Northern lights gradient',
    emoji:       '🌠',
    isDark:      true,
  },
  [THEMES.DESERT]: {
    label:       'Desert',
    description: 'Warm sand and terracotta',
    emoji:       '🏜️',
    isDark:      false,
  },
  [THEMES.LAVENDER]: {
    label:       'Lavender',
    description: 'Soft purple dusk fields',
    emoji:       '💜',
    isDark:      true,
  },
  // ── Light ─────────────────────────────────────────────────────
  [THEMES.LIGHT]: {
    label:       'Daylight',
    description: 'Clean warm parchment',
    emoji:       '☀️',
    isDark:      false,
  },
  [THEMES.ARCTIC]: {
    label:       'Arctic',
    description: 'Ice crystal, cool indigo',
    emoji:       '🧊',
    isDark:      false,
  },
  [THEMES.SAKURA]: {
    label:       'Sakura',
    description: 'Cherry blossom soft pink',
    emoji:       '🌸',
    isDark:      false,
  },
  [THEMES.SAND]: {
    label:       'Sand',
    description: 'Warm amber beach tones',
    emoji:       '🏖️',
    isDark:      false,
  },
  // ── Vivid ─────────────────────────────────────────────────────
  [THEMES.NEON]: {
    label:       'Neon',
    description: 'Glowing outlines on black',
    emoji:       '🟢',
    isDark:      true,
  },
  [THEMES.ROSE_GOLD]: {
    label:       'Rose Gold',
    description: 'Champagne pink luxury',
    emoji:       '🌹',
    isDark:      false,
  },
  [THEMES.TERMINAL]: {
    label:       'Terminal',
    description: 'Hacker green on black',
    emoji:       '💻',
    isDark:      true,
  },
  [THEMES.OCEAN]: {
    label:       'Ocean',
    description: 'Cerulean waves and sea foam',
    emoji:       '🐚',
    isDark:      false,
  },
};

export function isDarkTheme(theme) {
  return themeConfig[theme]?.isDark ?? true;
}
