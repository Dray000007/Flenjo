/**
 * Flenjo Recommendation Engine — Rule Configuration
 * All thresholds live here so rules can be tuned without touching logic.
 * Designed so an AI layer can replace or augment this later.
 */

export const CLOTHING_RULES = [
  {
    id: 'heavy-coat',
    condition: ({ temp }) => temp < 0,
    category: 'clothing',
    priority: 10,
    advice: 'Wear a heavy coat, gloves, and a hat — it\'s freezing.',
    icon: '🧥',
  },
  {
    id: 'warm-jacket',
    condition: ({ temp }) => temp >= 0 && temp < 10,
    category: 'clothing',
    priority: 9,
    advice: 'A warm jacket and layers are recommended.',
    icon: '🧣',
  },
  {
    id: 'light-jacket',
    condition: ({ temp }) => temp >= 10 && temp < 17,
    category: 'clothing',
    priority: 8,
    advice: 'A light jacket or hoodie will keep you comfortable.',
    icon: '🧥',
  },
  {
    id: 'light-layers',
    condition: ({ temp }) => temp >= 17 && temp < 24,
    category: 'clothing',
    priority: 7,
    advice: 'Light layers work well — t-shirt with an optional overshirt.',
    icon: '👕',
  },
  {
    id: 'dress-lightly',
    condition: ({ temp }) => temp >= 24,
    category: 'clothing',
    priority: 7,
    advice: 'Dress lightly — shorts and a t-shirt are ideal.',
    icon: '🩳',
  },
  {
    id: 'umbrella',
    condition: ({ precipProb }) => precipProb >= 50,
    category: 'clothing',
    priority: 9,
    advice: 'Carry an umbrella — rain is likely.',
    icon: '☂️',
  },
  {
    id: 'rain-jacket',
    condition: ({ precipProb }) => precipProb >= 30 && precipProb < 50,
    category: 'clothing',
    priority: 6,
    advice: 'Consider a rain jacket — showers are possible.',
    icon: '🌧️',
  },
  {
    id: 'sunscreen',
    condition: ({ uvIndex }) => uvIndex >= 6,
    category: 'clothing',
    priority: 8,
    advice: 'Apply sunscreen — UV index is high today.',
    icon: '🧴',
  },
  {
    id: 'sunglasses',
    condition: ({ uvIndex, isDay }) => uvIndex >= 4 && isDay,
    category: 'clothing',
    priority: 5,
    advice: 'Sunglasses are a good idea today.',
    icon: '😎',
  },
  {
    id: 'wind-proof',
    condition: ({ windSpeed }) => windSpeed >= 40,
    category: 'clothing',
    priority: 7,
    advice: 'Wear a windproof outer layer — it\'s very windy.',
    icon: '💨',
  },
];

export const TRAVEL_RULES = [
  {
    id: 'leave-early-rain',
    condition: ({ precipProb }) => precipProb >= 60,
    category: 'travel',
    priority: 9,
    advice: 'Leave earlier than usual — rain may slow traffic.',
    icon: '🚗',
  },
  {
    id: 'reduced-visibility',
    condition: ({ visibility }) => visibility != null && visibility < 5,
    category: 'travel',
    priority: 9,
    advice: 'Drive carefully — visibility is reduced.',
    icon: '🌫️',
  },
  {
    id: 'fog-caution',
    condition: ({ visibility }) => visibility != null && visibility < 2,
    category: 'travel',
    priority: 10,
    advice: 'Dense fog — use fog lights and drive slowly.',
    icon: '🌁',
  },
  {
    id: 'strong-wind-cycling',
    condition: ({ windSpeed }) => windSpeed >= 35,
    category: 'travel',
    priority: 7,
    advice: 'Strong winds — cycling may be difficult and unsafe.',
    icon: '🚲',
  },
  {
    id: 'ice-risk',
    condition: ({ temp, precipProb }) => temp <= 2 && precipProb >= 30,
    category: 'travel',
    priority: 10,
    advice: 'Ice risk on roads — allow extra travel time and brake gently.',
    icon: '🧊',
  },
  {
    id: 'great-cycling',
    condition: ({ windSpeed, precipProb, temp }) => windSpeed < 20 && precipProb < 20 && temp >= 10 && temp <= 26,
    category: 'travel',
    priority: 3,
    advice: 'Great conditions for cycling today.',
    icon: '🚴',
  },
];

export const HEALTH_RULES = [
  {
    id: 'hydration',
    condition: ({ temp }) => temp >= 25,
    category: 'health',
    priority: 8,
    advice: 'Stay hydrated — drink plenty of water in the heat.',
    icon: '💧',
  },
  {
    id: 'heat-warning',
    condition: ({ temp, humidity }) => temp >= 32 || (temp >= 28 && humidity >= 70),
    category: 'health',
    priority: 10,
    advice: 'Heat alert — avoid strenuous outdoor activity at peak hours.',
    icon: '🌡️',
  },
  {
    id: 'cold-precautions',
    condition: ({ temp }) => temp < 3,
    category: 'health',
    priority: 8,
    advice: 'Keep extremities warm to prevent frostbite risk.',
    icon: '🤧',
  },
  {
    id: 'uv-protect',
    condition: ({ uvIndex }) => uvIndex >= 8,
    category: 'health',
    priority: 9,
    advice: 'Extreme UV — seek shade between 11am–3pm.',
    icon: '☀️',
  },
  {
    id: 'air-quality-poor',
    condition: ({ aqi }) => aqi != null && aqi >= 80,
    category: 'health',
    priority: 9,
    advice: 'Poor air quality — limit prolonged outdoor exposure.',
    icon: '😷',
  },
  {
    id: 'air-quality-moderate',
    condition: ({ aqi }) => aqi != null && aqi >= 50 && aqi < 80,
    category: 'health',
    priority: 5,
    advice: 'Air quality is moderate — sensitive groups take care outdoors.',
    icon: '🫁',
  },
];

export const ACTIVITY_RULES = [
  {
    id: 'great-walk',
    condition: ({ temp, precipProb, windSpeed }) =>
      temp >= 10 && temp <= 28 && precipProb < 30 && windSpeed < 30,
    category: 'activity',
    priority: 5,
    advice: 'Perfect for a walk or run outside.',
    icon: '🚶',
  },
  {
    id: 'great-photography',
    condition: ({ cloudCover, precipProb, isDay }) =>
      cloudCover >= 30 && cloudCover <= 70 && precipProb < 20 && isDay,
    category: 'activity',
    priority: 4,
    advice: 'Overcast light is ideal for outdoor photography.',
    icon: '📷',
  },
  {
    id: 'indoor-day',
    condition: ({ precipProb, windSpeed, temp }) =>
      precipProb >= 70 || windSpeed >= 50 || temp < -5,
    category: 'activity',
    priority: 6,
    advice: 'A good day to stay indoors — try a café, gallery, or cinema.',
    icon: '🏠',
  },
  {
    id: 'gardening',
    condition: ({ temp, precipProb, windSpeed }) =>
      temp >= 8 && temp <= 28 && precipProb < 25 && windSpeed < 25,
    category: 'activity',
    priority: 3,
    advice: 'Ideal conditions for gardening.',
    icon: '🌱',
  },
  {
    id: 'stargazing',
    condition: ({ cloudCover, precipProb, isDay }) =>
      !isDay && cloudCover < 30 && precipProb < 10,
    category: 'activity',
    priority: 4,
    advice: 'Clear skies tonight — great for stargazing.',
    icon: '🌟',
  },
];
