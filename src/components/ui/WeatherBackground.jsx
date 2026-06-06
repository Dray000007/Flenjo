/**
 * WeatherBackground
 *
 * Renders a real Unsplash photo as a fixed full-screen background.
 * A gradient overlay sits on top of the photo for readability.
 * Content sits on z-index:1 above both layers.
 *
 * Transitions smoothly between photos when the weather changes.
 * Preloads the next image before switching to avoid flash.
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getWeatherBackground } from '@/config/weatherBackgrounds';

export default function WeatherBackground({ themeName }) {
  const [activeBg, setActiveBg]   = useState(() => getWeatherBackground(themeName));
  const [loading, setLoading]     = useState(false);
  const prevThemeRef              = useRef(themeName);

  useEffect(() => {
    if (themeName === prevThemeRef.current) return;
    prevThemeRef.current = themeName;

    const bg  = getWeatherBackground(themeName);
    setLoading(true);

    // Preload the image before swapping
    const img = new Image();
    img.src   = bg.photo;
    img.onload  = () => { setActiveBg(bg); setLoading(false); };
    img.onerror = () => { setActiveBg(bg); setLoading(false); }; // swap anyway on error
  }, [themeName]);

  return (
    <>
      {/* Photo layer — fixed, behind everything */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeBg.photo}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          style={{
            position:           'fixed',
            inset:              0,
            zIndex:             0,
            backgroundImage:    `url(${activeBg.photo})`,
            backgroundSize:     'cover',
            backgroundPosition: 'center',
            backgroundRepeat:   'no-repeat',
            willChange:         'opacity',
          }}
        />
      </AnimatePresence>

      {/* Gradient overlay — improves text/card readability */}
      <div
        style={{
          position:        'fixed',
          inset:           0,
          zIndex:          0,
          background:      activeBg.overlay,
          pointerEvents:   'none',
          transition:      'background 1.2s ease',
        }}
      />
    </>
  );
}
