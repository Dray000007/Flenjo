/**
 * Flenjo Weather Score System — Configuration
 * Each activity defines weighted factor ranges.
 * Scores are 0–100. All thresholds are data-driven and configurable here.
 */

export const SCORE_ACTIVITIES = [
  {
    id:    'commuting',
    label: 'Commuting',
    icon:  '🚌',
    color: '#38bdf8',
    description: 'How suitable is the weather for your daily commute?',
    factors: {
      temperature:  { weight: 0.15, ideal: [5, 28],  penalty: [-10, 38] },
      windSpeed:    { weight: 0.20, ideal: [0, 25],  penalty: [0,   55] },
      precipProb:   { weight: 0.35, ideal: [0, 15],  penalty: [0,  100] },
      visibility:   { weight: 0.20, ideal: [8, 999], penalty: [0,    2] },
      uvIndex:      { weight: 0.10, ideal: [0, 8],   penalty: [0,   12] },
    },
  },
  {
    id:    'running',
    label: 'Running',
    icon:  '🏃',
    color: '#2dd4bf',
    description: 'Conditions for an outdoor run.',
    factors: {
      temperature:  { weight: 0.30, ideal: [5, 22],  penalty: [-5,  35] },
      windSpeed:    { weight: 0.25, ideal: [0, 20],  penalty: [0,   50] },
      precipProb:   { weight: 0.25, ideal: [0, 20],  penalty: [0,  100] },
      visibility:   { weight: 0.10, ideal: [5, 999], penalty: [0,    1] },
      uvIndex:      { weight: 0.10, ideal: [0, 6],   penalty: [0,   12] },
    },
  },
  {
    id:    'cycling',
    label: 'Cycling',
    icon:  '🚴',
    color: '#a78bfa',
    description: 'Wind and rain make or break a bike ride.',
    factors: {
      temperature:  { weight: 0.20, ideal: [8, 26],  penalty: [-5,  36] },
      windSpeed:    { weight: 0.35, ideal: [0, 18],  penalty: [0,   50] },
      precipProb:   { weight: 0.30, ideal: [0, 15],  penalty: [0,  100] },
      visibility:   { weight: 0.10, ideal: [5, 999], penalty: [0,    1] },
      uvIndex:      { weight: 0.05, ideal: [0, 8],   penalty: [0,   12] },
    },
  },
  {
    id:    'photography',
    label: 'Photography',
    icon:  '📷',
    color: '#fb923c',
    description: 'Diffused light, low wind, and no rain = ideal shots.',
    factors: {
      temperature:  { weight: 0.10, ideal: [2, 30],  penalty: [-15, 38] },
      windSpeed:    { weight: 0.20, ideal: [0, 15],  penalty: [0,   40] },
      precipProb:   { weight: 0.30, ideal: [0, 20],  penalty: [0,  100] },
      visibility:   { weight: 0.25, ideal: [5, 999], penalty: [0,    1] },
      uvIndex:      { weight: 0.15, ideal: [1, 6],   penalty: [0,   12] },
    },
  },
  {
    id:    'gardening',
    label: 'Gardening',
    icon:  '🌱',
    color: '#4ade80',
    description: 'Mild temperatures and moist soil are perfect.',
    factors: {
      temperature:  { weight: 0.35, ideal: [8, 26],  penalty: [-5,  38] },
      windSpeed:    { weight: 0.15, ideal: [0, 20],  penalty: [0,   45] },
      precipProb:   { weight: 0.25, ideal: [0, 40],  penalty: [0,  100] },
      visibility:   { weight: 0.05, ideal: [2, 999], penalty: [0,    1] },
      uvIndex:      { weight: 0.20, ideal: [1, 7],   penalty: [0,   12] },
    },
  },
  {
    id:    'outdoor',
    label: 'Outdoor Fun',
    icon:  '⛺',
    color: '#67e8f9',
    description: 'General outdoor activities like picnics, sports, and events.',
    factors: {
      temperature:  { weight: 0.30, ideal: [15, 28], penalty: [-5,  36] },
      windSpeed:    { weight: 0.20, ideal: [0, 22],  penalty: [0,   50] },
      precipProb:   { weight: 0.30, ideal: [0, 15],  penalty: [0,  100] },
      visibility:   { weight: 0.10, ideal: [5, 999], penalty: [0,    1] },
      uvIndex:      { weight: 0.10, ideal: [1, 7],   penalty: [0,   12] },
    },
  },
];

export const SCORE_LABELS = [
  { min: 85, label: 'Excellent', color: '#4ade80' },
  { min: 70, label: 'Great',     color: '#a3e635' },
  { min: 55, label: 'Good',      color: '#facc15' },
  { min: 40, label: 'Fair',      color: '#fb923c' },
  { min:  0, label: 'Poor',      color: '#f87171' },
];

export function getScoreLabel(score) {
  return SCORE_LABELS.find(l => score >= l.min) || SCORE_LABELS[SCORE_LABELS.length - 1];
}
