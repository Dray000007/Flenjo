import { useState, useMemo } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '@/components/ui/Navbar';
import WeatherBackground from '@/components/ui/WeatherBackground';
import VoiceFAB from '@/components/voice/VoiceFAB';
import { VOICE_ENABLED } from '@/config/voice';
import { resolveWeatherTheme, getTimePeriod, WEATHER_THEMES } from '@/config/weatherThemes';

export default function RootLayout() {
  const [voiceWeatherCtx, setVoiceWeatherCtx] = useState(null);
  const [weatherData, setWeatherData]         = useState(null);

  const themeName = useMemo(() => {
    if (!weatherData?.current) return WEATHER_THEMES.NIGHT_STARS;
    const { current, daily } = weatherData;
    const period = getTimePeriod(daily?.[0]?.sunriseStr, daily?.[0]?.sunsetStr);
    return resolveWeatherTheme(
      current.weatherCode,
      current.isDay,
      period,
      current.temperature,
      current.windSpeed,
    );
  }, [weatherData]);

  return (
    /*
     * Root wrapper: position:relative + isolate so the fixed photo layers
     * (z-index:0) sit behind and the content div (z-index:1) sits in front.
     * No min-height on the wrapper — content drives the page height.
     */
    <div style={{ position: 'relative', isolation: 'isolate', minHeight: '100vh' }}>

      {/* Real photo background — position:fixed, z-index:0 */}
      <WeatherBackground themeName={themeName} />

      {/* All UI content — sits above the photo */}
      <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>
        <Navbar />
        <main className="lg:pl-64 min-h-screen">
          <div className="pt-[57px] lg:pt-0 px-4 lg:px-8 py-6 lg:py-8 max-w-6xl mx-auto">
            <Outlet context={{ setVoiceWeatherCtx, setWeatherData }} />
          </div>
        </main>
        {VOICE_ENABLED && <VoiceFAB weatherContext={voiceWeatherCtx} />}
      </div>
    </div>
  );
}
