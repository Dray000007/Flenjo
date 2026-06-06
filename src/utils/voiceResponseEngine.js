/**
 * Flenjo Voice Response Engine — Dynamic Personality System
 *
 * Architecture:
 *   transcript → intent match → template category → random template
 *   → variable injection → spoken response
 *
 * No AI, no external API.
 *
 * Public API (unchanged):
 *   generateVoiceResponse(transcript, weatherCtx, units, daily?) → string
 */

import {
  renderTemplate,
  buildVars,
  classifyTemp,
  classifyRain,
  getDayPeriod,
  isWeekend,
} from './templateEngine.js';

import {
  MORNING_GREETINGS,
  AFTERNOON_GREETINGS,
  EVENING_GREETINGS,
  SUNNY_WEATHER,
  HOT_WEATHER,
  COLD_WEATHER,
  RAINY_WEATHER,
  WINDY_WEATHER,
  SNOWY_WEATHER,
  FOGGY_WEATHER,
  TRAVEL_ADVICE,
  HEALTH_ADVICE,
  WEEKEND_ADVICE,
  UMBRELLA_RESPONSES,
  CLOTHING_RESPONSES,
  WEATHER_SUMMARY,
  FALLBACK_RESPONSES,
  // Casual imports
  GOODBYE_RESPONSES,
  THANKS_RESPONSES,
  HOW_ARE_YOU_RESPONSES,
  COMPLIMENT_RESPONSES,
  NAME_RESPONSES,
  HELP_RESPONSES,
  BORED_RESPONSES,
  JOKE_RESPONSES,
  TIME_RESPONSES,
  SORRY_RESPONSES,
  NEWS_RESPONSES,
  ROBOT_RESPONSES,
  POSITIVE_REACTION_RESPONSES,
  AFFECTION_RESPONSES,
} from '../data/voiceResponses.js';

// ─── Intent list ──────────────────────────────────────────────────
// IMPORTANT: casual intents that could match weather words come AFTER
// weather intents; weather intents are checked first.
const INTENTS = [

  // ══ CASUAL — checked before weather so "goodbye" doesn't match "weather" ══

  {
    id: 'goodbye',
    match: /^(bye|goodbye|see you|see ya|later|farewell|ciao|ta ta|ttyl|adios|take care|good night|goodnight)\b/i,
    respond: (w, u, vars) => renderTemplate(GOODBYE_RESPONSES, vars, true),
  },
  {
    id: 'thanks',
    match: /^(thank|thanks|cheers|ta\b|appreciate|that('s| was) (great|helpful|brilliant|perfect|amazing|awesome|wonderful))/i,
    respond: (w, u, vars) => renderTemplate(THANKS_RESPONSES, vars, true),
  },
  {
    id: 'howAreYou',
    match: /how are you|how('re| are) you|you (okay|alright|good|well|doing|feeling)|what('s| is) up|sup\b|hows it going|how's it going/i,
    respond: (w, u, vars) => renderTemplate(HOW_ARE_YOU_RESPONSES, vars, true),
  },
  {
    id: 'compliment',
    match: /you('re| are) (great|amazing|brilliant|fantastic|awesome|wonderful|smart|clever|the best|helpful|perfect)|well done|good (job|work|one)|nice one|love (this|the app|flenjo)/i,
    respond: (w, u, vars) => renderTemplate(COMPLIMENT_RESPONSES, vars, true),
  },
  {
    id: 'affection',
    match: /i love you|you('re| are) (my favourite|my favorite|the best app)|i('m | am )obsessed|you('re| are) so cool/i,
    respond: (w, u, vars) => renderTemplate(AFFECTION_RESPONSES, vars, true),
  },
  {
    id: 'name',
    match: /what('s| is) your name|who are you|what are you called|introduce yourself|tell me about yourself|are you (an app|a bot|ai|artificial)/i,
    respond: (w, u, vars) => renderTemplate(NAME_RESPONSES, vars, true),
  },
  {
    id: 'robot',
    match: /are you (real|a robot|a computer|human|alive|sentient|conscious)|do you (feel|think|know|understand|dream)/i,
    respond: (w, u, vars) => renderTemplate(ROBOT_RESPONSES, vars, true),
  },
  {
    id: 'help',
    match: /^(help|what can you (do|help)|how do (i use|you work)|what do you (do|know)|capabilities|commands|options|instructions)/i,
    respond: (w, u, vars) => renderTemplate(HELP_RESPONSES, vars, true),
  },
  {
    id: 'joke',
    match: /tell (me )?(a )?joke|make me laugh|something funny|got any jokes|joke time/i,
    respond: (w, u, vars) => renderTemplate(JOKE_RESPONSES, vars, true),
  },
  {
    id: 'bored',
    match: /i('m | am )(so )?bored|this is boring|nothing to do|entertain me|what should i do/i,
    respond: (w, u, vars) => renderTemplate(BORED_RESPONSES, vars, true),
  },
  {
    id: 'time',
    match: /what('s| is) the time|what time is it|current time|do you know the time/i,
    respond: (w, u, vars) => renderTemplate(TIME_RESPONSES, vars, true),
  },
  {
    id: 'sorry',
    match: /^(sorry|i apologise|i apologize|my bad|oops|pardon|excuse me|forgive me)/i,
    respond: (w, u, vars) => renderTemplate(SORRY_RESPONSES, vars, true),
  },
  {
    id: 'news',
    match: /what('s| is) (the )?news|any news|latest news|what('s| is) happening|anything interesting/i,
    respond: (w, u, vars) => renderTemplate(NEWS_RESPONSES, vars, true),
  },
  {
    id: 'positiveReaction',
    match: /^(wow|amazing|incredible|brilliant|fantastic|that('s| is) (amazing|brilliant|great|incredible|perfect|spot on|exactly right|so helpful))/i,
    respond: (w, u, vars) => renderTemplate(POSITIVE_REACTION_RESPONSES, vars, true),
  },

  // ══ GREETING — time-of-day aware ══

  {
    id: 'greeting',
    match: /^(hi|hello|hey|good morning|morning|good afternoon|afternoon|good evening|evening|wake up|start|yo\b|howdy)\b/i,
    respond: (w, u, vars) => {
      if (isWeekend()) return renderTemplate(WEEKEND_ADVICE, vars, true);
      const period = getDayPeriod();
      const pool   = period === 'morning'   ? MORNING_GREETINGS
                   : period === 'afternoon' ? AFTERNOON_GREETINGS
                   : EVENING_GREETINGS;
      return renderTemplate(pool, vars, true);
    },
  },

  // ══ WEATHER INTENTS ══

  {
    id: 'umbrella',
    match: /umbrella|rain|wet|precipitation|shower|drizzle|will it rain|is it (going to|gonna) rain/i,
    respond: (w, u, vars) => renderTemplate(UMBRELLA_RESPONSES[classifyRain(w.maxPrecipProb)], vars, true),
  },
  {
    id: 'clothing',
    match: /wear|cloth|dress|outfit|jacket|coat|layers|what (should|do) i (put on|wear)/i,
    respond: (w, u, vars) => renderTemplate(CLOTHING_RESPONSES[classifyTemp(w.temperature)], vars, true),
  },
  {
    id: 'temperature',
    match: /temperature|how (hot|cold|warm)|degrees|temp\b|celsius|fahrenheit|is it (hot|cold|warm|chilly|freezing)/i,
    respond: (w, u, vars) => {
      const tier = classifyTemp(w.temperature);
      if (tier === 'hot' || tier === 'warm') return renderTemplate(HOT_WEATHER,  vars, true);
      if (tier === 'cold' || tier === 'freezing') return renderTemplate(COLD_WEATHER, vars, true);
      return renderTemplate(WEATHER_SUMMARY, vars, true);
    },
  },
  {
    id: 'wind',
    match: /wind|breezy|gusty|gust|breeze|how (windy|breezy)/i,
    respond: (w, u, vars) => {
      if (w.windSpeed >= 20) return renderTemplate(WINDY_WEATHER, vars, true);
      return renderTemplate([
        "Wind is light in {city} today at {windSpeed}. No disruption expected.",
        "It's calm out there in {city}. Winds are just {windSpeed} — perfect for outdoor activities.",
        "Barely a breeze in {city} today. Winds at {windSpeed} — enjoy the calm conditions.",
      ], vars, true);
    },
  },
  {
    id: 'uv',
    match: /uv|sunscreen|sun protection|sunburn|spf|ultraviolet/i,
    respond: (w, u, vars) => renderTemplate(HEALTH_ADVICE, vars, true),
  },
  {
    id: 'fog',
    match: /fog|foggy|mist|misty|visibility|haze|hazy|can (i|you) see/i,
    respond: (w, u, vars) => {
      if (w.visibility != null && w.visibility < 10) return renderTemplate(FOGGY_WEATHER, vars, true);
      return renderTemplate([
        "Visibility in {city} is clear today at {visibility} kilometres. No fog expected.",
        "Crystal clear visibility in {city} — {visibility} kilometres. No mist or haze to worry about.",
        "Great visibility today in {city} at {visibility} kilometres. Nothing obscuring those views.",
      ], vars, true);
    },
  },
  {
    id: 'travel',
    match: /travel|commute|drive|driving|road|journey|traffic|commuting|transport|leave (early|now|for work)|get to work/i,
    respond: (w, u, vars) => renderTemplate(TRAVEL_ADVICE, vars, true),
  },
  {
    id: 'outdoor',
    match: /outside|outdoor|park|walk|run|jog|cycle|cycling|exercise|picnic|garden|hike|hiking|sport|football|cricket|golf|tennis/i,
    respond: (w, u, vars) => {
      if (w.maxPrecipProb >= 60) return renderTemplate(RAINY_WEATHER,  vars, true);
      if (w.windSpeed >= 40)     return renderTemplate(WINDY_WEATHER,  vars, true);
      if (w.temperature >= 28)   return renderTemplate(HOT_WEATHER,    vars, true);
      if (w.temperature < 0)     return renderTemplate(SNOWY_WEATHER,  vars, true);
      return renderTemplate(SUNNY_WEATHER, vars, true);
    },
  },
  {
    id: 'hydration',
    match: /water|hydrat|drink|thirst|dehydrat/i,
    respond: (w, u, vars) => renderTemplate(HEALTH_ADVICE, vars, true),
  },
  {
    id: 'snow',
    match: /snow|blizzard|ice|icy|frost|frozen|sleet/i,
    respond: (w, u, vars) => {
      if (w.temperature <= 2 || [71,73,75,77,85,86].includes(w.weatherCode)) {
        return renderTemplate(SNOWY_WEATHER, vars, true);
      }
      return renderTemplate([
        "No snow or ice expected in {city} today. Temperature is {temperature} — well above freezing.",
        "The ground is safe in {city}. At {temperature}, there's no risk of ice or snow today.",
        "Clear of snow and ice in {city}. {temperature} is too warm for wintry conditions today.",
      ], vars, true);
    },
  },
  {
    id: 'aqi',
    match: /air quality|pollution|air pollution|aqi|breathe|breathing/i,
    respond: (w, u, vars) => {
      if (!w.aqiLabel) return renderTemplate(["Air quality data isn't available for {city} right now."], vars, true);
      const aqiMessages = {
        'Good':           "Air quality in {city} is good today. No restrictions needed — enjoy the fresh air.",
        'Fair':           "Air quality in {city} is fair. Acceptable for most people, but sensitive groups should take note.",
        'Moderate':       "Air quality is moderate in {city}. Sensitive groups should limit prolonged outdoor exertion.",
        'Poor':           "Air quality is poor in {city} today. Limit time outdoors and avoid intense exercise outside.",
        'Very Poor':      "Very poor air quality in {city}. Stay indoors where possible and keep windows closed.",
        'Extremely Poor': "Extremely poor air quality in {city}. Avoid going outdoors. Wear a mask if you must go out.",
      };
      const template = aqiMessages[w.aqiLabel] || "Air quality is {condition} in {city} today.";
      const { resolveTemplate } = require('./templateEngine.js');
      return resolveTemplate ? resolveTemplate(template, vars) : template.replace(/\{(\w+)\}/g, k => vars[k] || k);
    },
  },
  {
    id: 'health',
    match: /health|sick|ill|allerg|asthm|medication|wellbeing|feel well|unwell/i,
    respond: (w, u, vars) => renderTemplate(HEALTH_ADVICE, vars, true),
  },
  {
    id: 'weekend',
    match: /weekend|saturday|sunday|day off|holiday|day out|plans|family|days out/i,
    respond: (w, u, vars) => renderTemplate(WEEKEND_ADVICE, vars, true),
  },
  {
    id: 'sunny',
    match: /sun|sunny|sunshine|clear sky|nice day|beautiful day|lovely day/i,
    respond: (w, u, vars) => {
      const tier = classifyTemp(w.temperature);
      if (tier === 'hot') return renderTemplate(HOT_WEATHER, vars, true);
      return renderTemplate(SUNNY_WEATHER, vars, true);
    },
  },
  {
    id: 'summary',
    match: /weather|today|forecast|overview|summary|tonight|this week|conditions|update|briefing/i,
    respond: (w, u, vars) => {
      const t    = w.temperature;
      const rain = w.maxPrecipProb;
      const code = w.weatherCode;
      if ([95,96,99].includes(code))              return renderTemplate(RAINY_WEATHER,  vars, true);
      if ([71,73,75,77,85,86].includes(code))     return renderTemplate(SNOWY_WEATHER,  vars, true);
      if ([45,48].includes(code))                 return renderTemplate(FOGGY_WEATHER,  vars, true);
      if (rain >= 60)                             return renderTemplate(RAINY_WEATHER,  vars, true);
      if (t >= 28)                                return renderTemplate(HOT_WEATHER,    vars, true);
      if (t < 5)                                  return renderTemplate(COLD_WEATHER,   vars, true);
      if ([0,1].includes(code) && t >= 15)        return renderTemplate(SUNNY_WEATHER,  vars, true);
      return renderTemplate(WEATHER_SUMMARY, vars, true);
    },
  },
];

// ─── Main export (signature unchanged) ───────────────────────────
export function generateVoiceResponse(transcript, weatherCtx, units, daily = null) {
  if (!transcript) {
    return "Sorry, I didn't catch that. Please tap the microphone and try again.";
  }
  if (!weatherCtx) {
    return "I don't have weather data loaded yet. Please search for a location first, then ask me anything.";
  }

  const vars = buildVars(weatherCtx, units, daily);

  for (const intent of INTENTS) {
    if (intent.match.test(transcript.trim())) {
      try {
        return intent.respond(weatherCtx, units, vars);
      } catch (e) {
        console.warn('[VoiceEngine] Error in intent', intent.id, e);
      }
    }
  }

  return renderTemplate(FALLBACK_RESPONSES, vars, true);
}
