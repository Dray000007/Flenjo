/**
 * Flenjo Weather Backgrounds
 *
 * Each weather condition maps to:
 *  - photo: a real Unsplash image URL (1920px wide, optimised)
 *  - thumb: smaller version for Settings preview cards (400px)
 *  - overlay: CSS gradient overlay so text/cards stay readable
 *  - cssVars: CSS variable overrides injected when this weather is active
 *    (lets card backgrounds, text, and accent colours shift to match the photo mood)
 *
 * All photos are free-to-use from Unsplash (unsplash.com/license).
 * Using the Unsplash Source API for reliable direct image links.
 */

export const WEATHER_BACKGROUNDS = {

  'clear-day': {
    label:   'Clear Sky',
    photo:   'https://images.unsplash.com/photo-1601297183305-6df142704ea2?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1601297183305-6df142704ea2?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(14,90,160,0.35) 0%, rgba(6,40,90,0.55) 100%)',
    mood:    'bright blue sky, sharp daylight',
  },

  'golden-sunrise': {
    label:   'Golden Sunrise',
    photo:   'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(200,80,0,0.25) 0%, rgba(100,30,0,0.60) 100%)',
    mood:    'warm golden sunrise glow',
  },

  'orange-sunset': {
    label:   'Orange Sunset',
    photo:   'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(180,60,0,0.20) 0%, rgba(80,20,0,0.65) 100%)',
    mood:    'vivid orange-red sunset sky',
  },

  'summer-day': {
    label:   'Summer Day',
    photo:   'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(30,140,200,0.20) 0%, rgba(10,60,120,0.50) 100%)',
    mood:    'bright summer blue sky',
  },

  'night-stars': {
    label:   'Starry Night',
    photo:   'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(5,5,30,0.40) 0%, rgba(2,2,18,0.70) 100%)',
    mood:    'deep milky way starfield',
  },

  'full-moon': {
    label:   'Full Moon',
    photo:   'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(10,15,50,0.45) 0%, rgba(4,6,30,0.70) 100%)',
    mood:    'bright full moon in dark sky',
  },

  'partly-cloudy': {
    label:   'Partly Cloudy',
    photo:   'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(60,90,130,0.30) 0%, rgba(30,50,90,0.55) 100%)',
    mood:    'blue sky with white clouds',
  },

  'fast-clouds': {
    label:   'Moving Clouds',
    photo:   'https://images.unsplash.com/photo-1517685352821-92cf88aee5a5?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1517685352821-92cf88aee5a5?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(70,90,110,0.35) 0%, rgba(30,45,65,0.60) 100%)',
    mood:    'dramatic fast-moving cloud formations',
  },

  'heavy-cloud': {
    label:   'Heavy Cloud',
    photo:   'https://images.unsplash.com/photo-1499956827185-0d63ee78a910?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1499956827185-0d63ee78a910?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(50,55,65,0.40) 0%, rgba(20,22,30,0.65) 100%)',
    mood:    'dark heavy overcast cloud cover',
  },

  'light-rain': {
    label:   'Light Rain',
    photo:   'https://images.unsplash.com/photo-1428592953211-077101b2021b?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1428592953211-077101b2021b?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(40,60,90,0.35) 0%, rgba(15,25,45,0.65) 100%)',
    mood:    'gentle rain on window, soft grey light',
  },

  'moderate-rain': {
    label:   'Moderate Rain',
    photo:   'https://images.unsplash.com/photo-1515694346937-94d85e41e93f?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1515694346937-94d85e41e93f?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(25,40,65,0.40) 0%, rgba(10,18,35,0.70) 100%)',
    mood:    'steady rain, wet streets, dark sky',
  },

  'heavy-rain': {
    label:   'Heavy Rain',
    photo:   'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(10,15,30,0.50) 0%, rgba(4,6,16,0.78) 100%)',
    mood:    'torrential downpour, dramatic dark storm',
  },

  'thunderstorm': {
    label:   'Thunderstorm',
    photo:   'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(5,5,20,0.50) 0%, rgba(2,2,10,0.80) 100%)',
    mood:    'lightning strike over dark stormy sky',
  },

  'snowfall': {
    label:   'Snowfall',
    photo:   'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(60,80,110,0.25) 0%, rgba(25,35,60,0.55) 100%)',
    mood:    'gentle snowfall in forest, soft white',
  },

  'blizzard': {
    label:   'Blizzard',
    photo:   'https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(30,40,65,0.45) 0%, rgba(12,16,35,0.72) 100%)',
    mood:    'whiteout blizzard, howling snow storm',
  },

  'foggy': {
    label:   'Foggy',
    photo:   'https://images.unsplash.com/photo-1485236715568-ddc5ee6ca227?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1485236715568-ddc5ee6ca227?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(80,90,100,0.30) 0%, rgba(40,45,55,0.60) 100%)',
    mood:    'dense morning fog over landscape',
  },

  'misty': {
    label:   'Misty',
    photo:   'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(70,85,100,0.28) 0%, rgba(35,42,55,0.55) 100%)',
    mood:    'soft mist rolling through mountains',
  },

  'windy': {
    label:   'Windy',
    photo:   'https://images.unsplash.com/photo-1504608524841-42584120d693?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1504608524841-42584120d693?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(45,60,85,0.35) 0%, rgba(20,28,45,0.62) 100%)',
    mood:    'wind-swept coastal scene, dramatic sky',
  },

  'tropical': {
    label:   'Tropical',
    photo:   'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(0,80,60,0.22) 0%, rgba(0,40,30,0.50) 100%)',
    mood:    'lush tropical beach, turquoise water',
  },

  'rainbow': {
    label:   'Rainbow',
    photo:   'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(20,50,80,0.20) 0%, rgba(10,25,50,0.48) 100%)',
    mood:    'vivid double rainbow over green valley',
  },

  'aurora': {
    label:   'Aurora Borealis',
    photo:   'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(0,20,30,0.30) 0%, rgba(0,8,16,0.62) 100%)',
    mood:    'green northern lights over snowy landscape',
  },

  'galaxy': {
    label:   'Galaxy',
    photo:   'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(5,2,20,0.38) 0%, rgba(2,0,10,0.68) 100%)',
    mood:    'milky way galaxy arc over dark horizon',
  },

  'fireflies': {
    label:   'Fireflies',
    photo:   'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(5,18,5,0.35) 0%, rgba(2,8,2,0.65) 100%)',
    mood:    'magical forest at night with bokeh lights',
  },

  'floating-clouds': {
    label:   'Night Clouds',
    photo:   'https://images.unsplash.com/photo-1504192010706-dd7f569ee2be?w=1920&q=80&fit=crop',
    thumb:   'https://images.unsplash.com/photo-1504192010706-dd7f569ee2be?w=400&q=70&fit=crop',
    overlay: 'linear-gradient(180deg, rgba(10,15,40,0.38) 0%, rgba(4,6,20,0.65) 100%)',
    mood:    'moonlit clouds drifting at night',
  },
};

/**
 * Get background config for a weather theme key.
 * Falls back to night-stars if key not found.
 */
export function getWeatherBackground(themeName) {
  return WEATHER_BACKGROUNDS[themeName] || WEATHER_BACKGROUNDS['night-stars'];
}
