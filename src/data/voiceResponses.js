/**
 * Flenjo Voice Response Templates
 * 110+ categorised templates with {variable} placeholders.
 *
 * Supported variables:
 *   {city}        — location name
 *   {temperature} — formatted temperature string
 *   {feelsLike}   — feels-like temperature
 *   {condition}   — weather description (e.g. "partly cloudy")
 *   {windSpeed}   — formatted wind speed
 *   {rainChance}  — precipitation probability %
 *   {humidity}    — relative humidity %
 *   {uvIndex}     — UV index number
 *   {high}        — today's high temperature
 *   {low}         — today's low temperature
 *   {visibility}  — visibility in km
 */

// ─── Morning Greetings ───────────────────────────────────────────
export const MORNING_GREETINGS = [
  "Good morning. Here's your weather update for {city}. Currently {temperature} and {condition}.",
  "Morning! Let's see what today has in store. It's {temperature} in {city} right now.",
  "Welcome back. Today's forecast for {city} shows {condition} with a high of {high}.",
  "Rise and shine. Weather conditions in {city} are now available. Expect {condition} today.",
  "A new day begins. In {city} it's currently {temperature} and feeling like {feelsLike}.",
  "Good morning from Flenjo. {city} is starting the day at {temperature} with {condition}.",
  "Here's your morning briefing. {condition} in {city}, currently {temperature}.",
  "Morning update ready. {city} today: {condition}, {temperature}, humidity at {humidity} percent.",
  "Good morning! {city} wakes up to {condition} skies and {temperature} this morning.",
  "Start your day informed. {city} is {temperature} right now with {condition} expected throughout.",
];

// ─── Afternoon Greetings ─────────────────────────────────────────
export const AFTERNOON_GREETINGS = [
  "Good afternoon. Current conditions in {city}: {temperature} and {condition}.",
  "Here's your midday update for {city}. It's {temperature} with {condition} skies.",
  "Afternoon check-in. {city} is sitting at {temperature} right now. {condition} continues.",
  "Good afternoon! The weather in {city} is {condition} at {temperature}.",
  "Midday forecast: {city} is seeing {condition} with temperatures at {temperature}.",
];

// ─── Evening Greetings ───────────────────────────────────────────
export const EVENING_GREETINGS = [
  "Good evening. Here's the latest from {city}. Currently {temperature} and {condition}.",
  "Evening update for {city}. Temperatures have reached {temperature} with {condition} skies.",
  "Good evening! {city} is winding down at {temperature}. Tonight expect {condition}.",
  "Here's your evening summary. {city} is at {temperature} with {condition} conditions.",
  "Evening check. {city} finishing the day at {temperature}. {condition} expected overnight.",
];

// ─── Sunny Weather ───────────────────────────────────────────────
export const SUNNY_WEATHER = [
  "Sunshine is on the menu today in {city}. Clear skies and {temperature} — perfect for getting outside.",
  "Brilliant sunshine expected in {city} today. Temperatures reaching {temperature}, so slip on some sunscreen.",
  "What a day! {city} is seeing clear skies and {temperature}. Make the most of it outdoors.",
  "It's a gorgeous day in {city}. {temperature}, clear skies, and UV index at {uvIndex}. Don't forget sun protection.",
  "Crystal clear skies over {city} today. {temperature} makes this ideal for a walk or outdoor activity.",
  "The sun is out in full force in {city}. {temperature} and clear — a great opportunity to enjoy some fresh air.",
  "Lovely clear weather in {city} today. {temperature} with {condition} — outdoor plans are looking great.",
  "Not a cloud in sight over {city}. {temperature} and glorious sunshine all day long.",
  "Blue skies and warm sunshine in {city}. Currently {temperature} with UV index reaching {uvIndex} — sunscreen is wise.",
  "Ideal conditions in {city} today. Clear skies, {temperature}, and low wind. Get outside and enjoy it.",
];

// ─── Hot Weather ─────────────────────────────────────────────────
export const HOT_WEATHER = [
  "It's a scorcher in {city} today. {temperature} with a UV index of {uvIndex}. Stay hydrated and seek shade when you can.",
  "High temperatures expected in {city}. {temperature} — keep water nearby and wear lightweight, breathable clothing.",
  "Heat warning: {city} is reaching {temperature} today. Limit outdoor activity during peak hours and apply SPF 50 or higher.",
  "Sweltering conditions in {city} today. {temperature} and climbing. Drink plenty of water and wear a hat outdoors.",
  "It's very hot in {city} — {temperature}. If you're heading out, cover up, stay hydrated, and avoid the midday sun.",
  "Temperatures are soaring in {city}. At {temperature}, this is a day for light clothing, sunglasses, and lots of water.",
  "A real heatwave day in {city}. {temperature} expected, UV index at {uvIndex}. Check on elderly neighbours and keep cool.",
  "Baking conditions today in {city}. {temperature} — breathable fabrics, shade, and regular hydration are your best friends.",
  "Hot and sunny in {city} today. {temperature} with humidity at {humidity} percent. It could feel even warmer than that.",
  "Extreme heat possible in {city}. {temperature} forecast. Reapply sunscreen every two hours if spending time outdoors.",
];

// ─── Cold Weather ────────────────────────────────────────────────
export const COLD_WEATHER = [
  "Bundle up today in {city}. It's {temperature} and feeling like {feelsLike}. Layers are your best friend today.",
  "Chilly conditions in {city}. {temperature} outside — a warm coat, scarf, and gloves are strongly recommended.",
  "Cold day ahead in {city}. Temperatures at {temperature}, feeling like {feelsLike}. Don't underestimate the chill.",
  "It's bitterly cold in {city} right now. {temperature} — thermal layers, a heavy coat, and warm footwear are essential.",
  "Wrap up well before heading out in {city}. {temperature} today with wind chill making it feel closer to {feelsLike}.",
  "Winter is making itself known in {city}. {temperature} — dress in warm layers and keep your extremities covered.",
  "Cold and crisp in {city} today. {temperature} outside. A solid coat and warm accessories will keep you comfortable.",
  "Temperatures have dropped in {city}. {temperature} right now — ideal conditions for layering up before you leave the house.",
  "Frosty start in {city} this morning. {temperature} outside, feeling like {feelsLike}. Warm clothing is non-negotiable today.",
  "Bracing cold in {city} today. {temperature} — don't forget gloves, a scarf, and a hat if you're spending time outdoors.",
];

// ─── Rainy Weather ───────────────────────────────────────────────
export const RAINY_WEATHER = [
  "Rain is expected in {city} today with a {rainChance} percent chance. Carry an umbrella and waterproof footwear.",
  "Wet conditions ahead for {city}. {rainChance} percent rain probability — pack your umbrella before you leave.",
  "Showers likely in {city} today. {rainChance} percent chance of rain — a waterproof jacket is a wise choice.",
  "It's a rainy one in {city}. Precipitation expected throughout the day. Allow extra travel time and drive carefully on wet roads.",
  "Don't leave home without an umbrella in {city} today. Rain probability is {rainChance} percent and showers are imminent.",
  "Rainy day in {city}. {condition} with {rainChance} percent chance of rain. Waterproof your footwear and cover up.",
  "Expect showers in {city} today. With {rainChance} percent rain likelihood, wet roads and reduced visibility are possible.",
  "A damp day lies ahead in {city}. {rainChance} percent rain chance — waterproof jacket and umbrella are strongly advised.",
  "Rain is on the way to {city}. {rainChance} percent probability of showers. Commuters should plan for possible delays.",
  "Wet weather warning for {city}. Rainfall expected — roads may become slippery, so drive with extra caution.",
];

// ─── Windy Weather ───────────────────────────────────────────────
export const WINDY_WEATHER = [
  "Gusty winds expected in {city} today. Wind speeds reaching {windSpeed} — secure loose outdoor items before they blow away.",
  "It's a breezy one in {city}. Winds at {windSpeed} — outdoor activities may be disrupted and travel could be affected.",
  "Strong gusts in {city} today. {windSpeed} winds — pedestrians and cyclists should take extra care on exposed routes.",
  "Windy conditions across {city}. {windSpeed} winds are forecast — allow extra time if travelling and hold onto your hat.",
  "The wind is picking up in {city}. {windSpeed} gusts expected — tree branches and debris can be hazards, stay aware.",
  "High winds today in {city}. {windSpeed} forecast — driving may be affected, particularly for high-sided vehicles.",
  "Blustery day ahead in {city}. Winds reaching {windSpeed} — outdoor events may be disrupted and umbrellas may invert.",
  "Wind advisory for {city}. {windSpeed} gusts — secure garden furniture, outdoor equipment, and any loose structures.",
  "Expect strong winds in {city} today. {windSpeed} — cyclists and motorcyclists should exercise extra caution on open roads.",
  "Breezy and unsettled in {city}. Winds at {windSpeed} — factor in possible disruption to travel and outdoor plans.",
];

// ─── Snowy Weather ───────────────────────────────────────────────
export const SNOWY_WEATHER = [
  "Snow is expected in {city} today. Wear winter boots and warm layers — icy paths are likely, so step carefully.",
  "Snowfall forecast for {city}. Roads may become icy and dangerous. Allow significantly more travel time than usual.",
  "Winter conditions in {city} today. Snow and ice expected — gritting vehicles will be out, but roads may remain hazardous.",
  "Snowy weather ahead in {city}. Thermal clothing, winter boots, and a heavy coat are essential today.",
  "Heavy snowfall possible in {city}. Travel disruption is likely — check transport updates before heading out.",
  "Snow is falling in {city}. Temperatures at {temperature} — black ice is a real risk on untreated surfaces.",
  "Wintry conditions in {city} today. Pack snow boots and warm layers, and leave extra time for your journey.",
  "Blizzard-like conditions possible in {city}. Stay indoors if possible, and only travel if absolutely necessary.",
  "Snow and ice across {city} today. Roads are treacherous — slow down, keep distance, and avoid sharp braking.",
  "A white one in {city} today. Snowfall expected — check school and service closures and prepare for disruption.",
];

// ─── Foggy Weather ───────────────────────────────────────────────
export const FOGGY_WEATHER = [
  "Dense fog in {city} this morning. Visibility down to {visibility} kilometres — use fog lights and drive slowly.",
  "Foggy conditions across {city}. Reduced visibility of {visibility} kilometres — allow extra travel time and drive with care.",
  "A misty morning in {city}. Visibility is limited to {visibility} kilometres — pedestrians and cyclists should stay visible.",
  "Fog advisory for {city}. With visibility at {visibility} kilometres, travel is significantly impacted. Proceed with caution.",
  "Thick fog over {city} right now. {visibility} kilometre visibility — switch on fog lights and reduce your speed.",
  "Poor visibility in {city} due to fog. {visibility} kilometres — traffic is likely slow and delays are expected.",
  "Foggy start to the day in {city}. Visibility down to {visibility} kilometres — allow extra time and keep lights on.",
  "Mist and fog across {city} this morning. Keep headlights dipped and maintain a safe following distance on all roads.",
  "Fog blankets {city} this morning. {visibility} kilometres visibility — road markings may be hard to see, so drive cautiously.",
  "Early morning fog in {city}. Conditions should improve later, but for now visibility is {visibility} kilometres.",
];

// ─── Travel Advice ───────────────────────────────────────────────
export const TRAVEL_ADVICE = [
  "Travel conditions in {city} today: {condition} with {windSpeed} winds. Allow extra time and check transport updates.",
  "Planning to commute in {city}? With {rainChance} percent rain chance, roads may be wet and public transport could be delayed.",
  "Road conditions in {city} today are affected by {condition}. Drive carefully and maintain safe following distances.",
  "Travel advice for {city}: {condition} and {temperature} outside. Wet or icy roads may cause delays — plan ahead.",
  "If you're commuting in {city} today, expect {condition}. Allow extra journey time and stay updated on transport news.",
  "Weather is impacting travel in {city} today. {condition} conditions — consider public transport if possible.",
  "Driving in {city} today? {condition} with {windSpeed} winds — reduce speed on exposed roads and stay alert.",
  "Public transport in {city} may be affected by {condition} today. Check live updates before you travel.",
  "Journey planner for {city}: {temperature}, {condition}, {rainChance} percent rain chance. Dress appropriately and allow extra time.",
  "Travel smart in {city} today. {condition} conditions mean roads may be affected — stay safe and check live updates.",
];

// ─── Health Advice ───────────────────────────────────────────────
export const HEALTH_ADVICE = [
  "Health tip for today in {city}: UV index is {uvIndex}. Apply broad-spectrum sunscreen if spending time outdoors.",
  "With temperatures at {temperature} in {city}, staying hydrated is important. Aim for at least two litres of water today.",
  "Cold weather in {city} at {temperature} can affect your health. Keep warm, especially your chest and head.",
  "High humidity at {humidity} percent in {city} today. This can make the heat feel more intense — drink water regularly.",
  "UV index is at {uvIndex} in {city} today. Protect your skin with sunscreen, a hat, and UV-blocking sunglasses.",
  "It's cold in {city} at {temperature}. Respiratory conditions can worsen in cold dry air — dress warmly and stay indoors if unwell.",
  "Hot conditions in {city} today at {temperature}. Elderly residents and young children are most at risk — keep them cool and hydrated.",
  "Air quality may be affected by {condition} in {city} today. If you have respiratory conditions, take your medication as prescribed.",
  "Seasonal health reminder for {city}: {temperature} outside and {condition}. Dress in layers to regulate body temperature.",
  "With {humidity} percent humidity in {city} today, dehydration can sneak up on you. Keep water close throughout the day.",
];

// ─── Weekend Advice ──────────────────────────────────────────────
export const WEEKEND_ADVICE = [
  "Weekend forecast for {city}: {condition} and {temperature}. Great conditions for outdoor family activities.",
  "Planning a weekend trip from {city}? {condition} skies and {temperature} make this a good one for exploring.",
  "Weekend weather in {city} looks {condition} with {temperature}. Park visits, walks, and outdoor dining are all on the cards.",
  "Good news for the weekend in {city}. {condition} and {temperature} — ideal for recreation and outdoor plans.",
  "Weekend update for {city}: {temperature} and {condition}. Pack the family into the car and make the most of it.",
  "It's shaping up to be a lovely weekend in {city}. {condition}, {temperature}, and {rainChance} percent rain chance. Get outside.",
  "Weekend weather briefing: {city} is expecting {condition} with temperatures around {temperature}. A great day to recharge outdoors.",
  "If you're planning outdoor activities this weekend in {city}, conditions look {condition} at {temperature}. Enjoy!",
  "Recreation forecast for {city} this weekend: {condition} and {temperature}. Gardens, parks, and sports pitches should be busy.",
  "Weekend vibes in {city}. {condition} skies and {temperature} — whether it's a hike, a picnic, or a walk, today's your day.",
];

// ─── Umbrella Responses ──────────────────────────────────────────
export const UMBRELLA_RESPONSES = {
  high:   [
    "Yes, definitely take an umbrella today in {city}. Rain probability is {rainChance} percent — you will get wet without one.",
    "An umbrella is essential today in {city}. {rainChance} percent chance of rain and showers are already forming.",
    "Don't leave without your umbrella. Rain is highly likely in {city} at {rainChance} percent probability.",
    "Rain is almost certain in {city} today. {rainChance} percent chance — umbrella, waterproof jacket, and boots are all wise.",
    "Absolutely bring an umbrella. {city} has a {rainChance} percent rain probability — this is not one to risk.",
  ],
  medium: [
    "It's worth taking an umbrella in {city} today. Rain probability is {rainChance} percent — showers are possible.",
    "There's a {rainChance} percent chance of rain in {city}. Pop an umbrella in your bag just to be safe.",
    "Rain is possible in {city} today at {rainChance} percent. An umbrella won't hurt — better safe than sorry.",
    "Odds are roughly even for rain in {city} today. {rainChance} percent probability — an umbrella is a sensible precaution.",
    "A light umbrella or packaway rain jacket could come in handy in {city} today. {rainChance} percent rain chance.",
  ],
  low:    [
    "Probably not needed today in {city}. Rain probability is only {rainChance} percent — conditions are mostly dry.",
    "You should be fine without an umbrella in {city}. Just a {rainChance} percent chance of rain today.",
    "Rain is unlikely in {city} today at {rainChance} percent. Leave the umbrella at home and enjoy the dry weather.",
    "No umbrella needed in {city} today. {rainChance} percent rain chance — dry conditions are expected.",
    "Dry day ahead in {city}. With only {rainChance} percent rain probability, you can leave your umbrella behind.",
  ],
};

// ─── Clothing Responses ──────────────────────────────────────────
export const CLOTHING_RESPONSES = {
  freezing: [
    "Dress for the deep freeze in {city}. {temperature} outside — heavy coat, thermal base layers, gloves, hat, and scarf are essential.",
    "Freezing conditions in {city} at {temperature}. Maximum layers today — thermal vest, thick jumper, heavy coat, and waterproof over the top.",
    "It's seriously cold in {city}. {temperature} and feeling like {feelsLike}. Don't go out without full winter gear.",
    "Hypothermia territory in {city} today at {temperature}. Thermal clothing from head to toe — no exposed skin if possible.",
    "Bundle up completely for {city} today. {temperature} requires a heavy winter coat, thick socks, waterproof boots, and warm accessories.",
  ],
  cold:    [
    "It's a cold one in {city} today. {temperature} — a warm jacket, scarf, and layers will keep you comfortable.",
    "Cold day in {city} at {temperature}. Layer up — a thermal base layer under your usual outfit will make a real difference.",
    "Wrap up for {city} today. {temperature} outside and feeling like {feelsLike} — don't leave home underdressed.",
    "Chilly conditions in {city}. {temperature} — a good coat, warm boots, and a few layers will see you through the day.",
    "Cold weather dressing for {city}: {temperature} outside. A warm mid-layer, coat, gloves, and a hat are all sensible choices.",
  ],
  mild:    [
    "Mild conditions in {city} today. {temperature} — light layers or a hoodie should be just right.",
    "Comfortable weather in {city} at {temperature}. A long-sleeve top or light jacket will do the trick today.",
    "Mild and pleasant in {city} today. {temperature} — no need for heavy clothing, but a light layer is a good idea.",
    "A light jacket or overshirt is all you need in {city} today. {temperature} and {condition} — easy dressing.",
    "{city} is mild today at {temperature}. Light layers are perfect — you can always remove one if you warm up.",
  ],
  warm:    [
    "Warm and comfortable in {city} today. {temperature} — a t-shirt and light trousers or a summer dress will be perfect.",
    "Dress lightly in {city} today. {temperature} and sunny — a t-shirt, shorts, and some sunscreen are all you need.",
    "T-shirt weather in {city}. {temperature} and {condition} — leave the heavy layers at home today.",
    "Light summer clothing is ideal for {city} today. {temperature} — breathable fabrics and comfortable shoes are the order of the day.",
    "Keep it casual and cool in {city}. {temperature} today — light fabrics, sandals, and sun protection are recommended.",
  ],
  hot:     [
    "Dress for the heat in {city} today. {temperature} — lightweight, breathable fabrics, sunglasses, a hat, and sunscreen.",
    "It's hot in {city} at {temperature}. Loose, light-coloured clothing will help keep you cool. Don't forget SPF.",
    "Heat dressing advice for {city}: {temperature} outside. Go for breathable fabrics, cover your head, and apply sunscreen liberally.",
    "Minimal, light clothing is the answer for {city} today. {temperature} — linen or cotton fabrics, sandals, hat, and sunglasses.",
    "Hot weather fashion in {city}: {temperature} demands the lightest clothing you have. Avoid dark colours that absorb heat.",
  ],
};

// ─── General Weather Summary ─────────────────────────────────────
export const WEATHER_SUMMARY = [
  "{condition} in {city} today. Currently {temperature}, feeling like {feelsLike}. High of {high}, low of {low}.",
  "Today in {city}: {condition}, {temperature} right now. Expect a high of {high} and a low of {low}.",
  "Weather summary for {city}: {condition} with {temperature} currently. Rain chance is {rainChance} percent.",
  "Here's your full forecast for {city}: {condition}, {temperature}, winds at {windSpeed}, humidity {humidity} percent.",
  "{city} today is seeing {condition} at {temperature}. UV index is {uvIndex} and wind is at {windSpeed}.",
  "Current conditions in {city}: {temperature} and {condition}. Humidity {humidity} percent, wind {windSpeed}.",
  "Full weather picture for {city}: {temperature} now, {condition} skies, UV {uvIndex}, wind {windSpeed}.",
  "Today's outlook for {city}: {condition} and {temperature}. High {high}, low {low}, rain chance {rainChance} percent.",
  "{city} weather right now: {temperature} and {condition}. Feels like {feelsLike} with {humidity} percent humidity.",
  "Forecast snapshot for {city}: {condition}, {temperature} currently. Wind at {windSpeed}, UV index {uvIndex}.",
];

// ─── Not Understood / Fallback ───────────────────────────────────
export const FALLBACK_RESPONSES = [
  "I can help with weather questions for {city}. Try asking about clothing, travel, rain, or today's conditions.",
  "Sorry, I didn't quite catch that. Ask me about the weather in {city} — umbrellas, clothing, or conditions.",
  "I'm not sure I understood. I can tell you about temperature, rain, wind, or what to wear in {city} today.",
  "Could you try rephrasing that? I'm best at weather questions — try asking about rain, clothing, or travel in {city}.",
  "I specialise in weather advice for {city}. Ask me about rain chances, clothing, UV, wind, or travel conditions.",
];

// ─── Convenience export — all categories ─────────────────────────
export default {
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
};

// ─── Casual: Goodbye ─────────────────────────────────────────────
export const GOODBYE_RESPONSES = [
  "Goodbye! Stay dry out there in {city}.",
  "Take care! The weather in {city} looks {condition} today.",
  "See you later! Don't forget, it's {temperature} outside.",
  "Bye! Check back later for updated conditions in {city}.",
  "Take care and stay safe. It's {condition} out there right now.",
  "Goodbye for now. Have a great day despite the {condition} weather!",
  "Later! If the weather changes in {city}, I'll be right here.",
  "Safe travels! Current conditions in {city} are {condition}.",
  "Catch you later. Keep an eye on those {condition} skies.",
  "Goodbye! Remember, {city} is at {temperature} right now, so dress accordingly.",
];

// ─── Casual: Thank you ───────────────────────────────────────────
export const THANKS_RESPONSES = [
  "You're welcome! Let me know if you need any more weather info.",
  "Happy to help! Stay prepared out there in {city}.",
  "Anytime! That's what I'm here for.",
  "No problem at all! Weather in {city} can change quickly, so check back soon.",
  "Glad I could help. Have a great day out there!",
  "Of course! Ask me anything about the weather anytime.",
  "You're very welcome. Stay safe in those {condition} conditions.",
  "My pleasure! Keeping you weather-ready is what I love to do.",
  "Anytime! I'm always here when the weather gets tricky.",
  "Happy to help. Don't let {city}'s weather catch you off guard!",
];

// ─── Casual: How are you ─────────────────────────────────────────
export const HOW_ARE_YOU_RESPONSES = [
  "I'm doing great, thanks for asking! More importantly, it's {temperature} in {city} right now. How are you planning your day?",
  "All good here! The weather in {city} is {condition} today — hope that helps your plans.",
  "Feeling sharp and ready to help! It's {condition} out there in {city}, so what can I tell you?",
  "Can't complain! Though I do keep an eye on those {condition} skies over {city} for you.",
  "I'm wonderful, thank you! Ready to help with anything weather-related in {city}.",
  "Doing brilliantly! The weather assistant life suits me. Currently {temperature} in {city} — quite {condition}.",
  "Never better! I've been tracking those {condition} conditions in {city} all day. What can I help with?",
  "Fantastic, as always! How are you doing in this {condition} weather?",
  "I'm great! Though I should mention it's {temperature} outside — hope you're dressed for it.",
  "Wonderful, thanks! Ready and waiting to help you navigate {city}'s weather.",
];

// ─── Casual: Compliments to Flenjo ───────────────────────────────
export const COMPLIMENT_RESPONSES = [
  "Thank you, that means a lot! Now, let me keep earning it — it's {temperature} in {city} right now.",
  "You're too kind! I just want to keep you weather-ready at all times.",
  "Aw, thank you! I do my best to keep you one step ahead of {city}'s weather.",
  "That's very sweet of you! I'll keep watching those {condition} skies for you.",
  "Thank you so much! Weather forecasting for {city} is my passion.",
  "You made my day! Now let me make yours — it's {condition} out there, so plan accordingly.",
  "Much appreciated! I'm here all day, every day, rain or shine — mostly rain, it seems.",
  "You're very kind! I promise to always give you the most accurate conditions for {city}.",
  "Thank you! I try my best. The weather in {city} keeps me on my toes.",
  "How lovely of you to say that! Right back at you for being so weather-smart.",
];

// ─── Casual: What's your name / who are you ───────────────────────
export const NAME_RESPONSES = [
  "I'm Flenjo, your intelligent weather companion! I'm here to help you navigate {city}'s weather conditions.",
  "The name's Flenjo! I specialise in weather forecasts, clothing advice, and travel tips for {city}.",
  "I'm Flenjo — your personal weather assistant. Currently tracking {condition} conditions in {city} for you.",
  "Flenjo at your service! I track the weather in {city} so you don't have to worry about being caught off guard.",
  "I'm Flenjo, and I know everything about weather — well, everything about {city}'s weather anyway.",
  "Call me Flenjo! I'm your go-to companion for staying prepared in {condition} conditions.",
  "Flenjo here! Think of me as your very well-informed weather-obsessed friend.",
  "I'm Flenjo — part weather forecaster, part style advisor. Currently, it's {temperature} in {city}.",
  "The name's Flenjo! I live and breathe weather data so you can focus on your day.",
  "I'm Flenjo, your smart weather companion. Ready to help you tackle {condition} conditions in {city}.",
];

// ─── Casual: What can you do / help ──────────────────────────────
export const HELP_RESPONSES = [
  "I can help you with loads of things! Ask me about rain chances, what to wear, UV levels, wind, travel advice, or a full weather summary for {city}.",
  "Here's what I do: weather forecasts, clothing recommendations, travel advice, UV warnings, fog alerts, and health tips — all for {city}.",
  "Ask me anything weather-related! Try: 'Will it rain?', 'What should I wear?', 'Is it good for cycling?', or 'Give me a weather summary'.",
  "I'm your weather expert for {city}. I can talk about rain, wind, temperature, snow, fog, UV, air quality, and weekend plans.",
  "Good question! I specialise in weather advice. Try asking about umbrellas, clothing, driving conditions, or outdoor activities.",
  "I can answer weather questions, give clothing advice, warn you about UV exposure, suggest travel precautions, and more — all for {city}.",
  "Here to help! I can tell you whether to pack an umbrella, what layers to wear, or whether to brave the {condition} conditions outside.",
  "Think of me as your weather-smart friend. I cover rain, temperature, wind, snow, fog, UV, and general forecasts for {city}.",
  "I handle everything weather-related for {city}. Just ask me naturally — like 'should I take an umbrella?' or 'what's the UV like today?'",
  "Try asking me: 'Do I need an umbrella?', 'What should I wear?', 'Is it good for a walk?', or just 'What's the weather like today?'",
];

// ─── Casual: I'm bored ───────────────────────────────────────────
export const BORED_RESPONSES = [
  "Bored? With {condition} weather at {temperature} in {city}, that's a good reason to get outside and shake it off!",
  "Boredom is no match for a weather update! It's {temperature} and {condition} in {city} — plenty of weather to enjoy.",
  "If you're bored, the weather might just be your cure. It's {condition} outside — perfect for a change of scenery.",
  "Let's fix that! With {temperature} and {condition} conditions in {city}, there's no excuse to be stuck inside.",
  "I get it. How about this — it's {condition} and {temperature} in {city}. That sounds like an adventure waiting to happen.",
  "Bored? The weather disagrees with that idea. {condition} skies at {temperature} — get out there!",
  "Sounds like the weather might have something for you. {condition} today in {city} — perhaps a walk would cure that boredom.",
  "Well, I can talk weather all day! It's {temperature} in {city} right now. Want a full forecast to plan something fun?",
  "Even in {condition} weather, there's always something to do in {city}. Ask me for outdoor activity tips!",
  "The cure for boredom is a change of scenery. It's {temperature} outside — dress for it and head out!",
];

// ─── Casual: Tell me a joke ───────────────────────────────────────
export const JOKE_RESPONSES = [
  "Why did the weather forecaster get fired? Because his performance was under the weather! Speaking of which, it's {condition} in {city} right now.",
  "What do you call it when it rains chickens and ducks? Fowl weather! Much like what's happening in {city} today.",
  "Why can't you trust the weather? Because it's always changing — much like {city}'s {condition} forecast!",
  "What did the tornado say to the sports car? Want to go for a spin? Winds are at {windSpeed} today, so maybe not.",
  "Why do meteorologists make great friends? Because they're always checking up on you — just like I do for {city}!",
  "What's a tornado's favourite game? Twister, obviously. Though with {windSpeed} winds in {city} today, I'd skip outdoor games.",
  "I tried to catch some fog earlier. I mist. Visibility is {visibility} kilometres in {city} today — I can relate.",
  "What do you call a wet bear? A drizzly bear. Speaking of drizzle, rain chance in {city} is {rainChance} percent today.",
  "Why did the sun go to school? To get a little brighter. UV index is {uvIndex} today — perhaps it already graduated.",
  "What's a cloud's favourite drink? Mountain Dew, of course. Currently {condition} in {city}, so that tracks.",
];

// ─── Casual: What time is it ──────────────────────────────────────
export const TIME_RESPONSES = [
  "I'm a weather assistant, so time isn't really my speciality — but I can tell you it's {condition} right now in {city}!",
  "I don't have a clock, but I have a forecast! Currently {temperature} and {condition} in {city}.",
  "Time? Check your phone for that — I'm better with weather. Currently {condition} and {temperature} in {city}.",
  "I'm more of a weather expert than a timekeeper, but it looks like it's {condition} time in {city}!",
  "Your device can tell you the time. I can tell you it's {condition} at {temperature} in {city} right now — probably more useful.",
];

// ─── Casual: Sorry / Apology ─────────────────────────────────────
export const SORRY_RESPONSES = [
  "No need to apologise! I'm just here to help with the weather in {city}. What can I do for you?",
  "Not at all, don't worry about it! Ask me anything about the weather and I'll sort you out.",
  "Apology accepted, though none was needed! It's {condition} in {city} — now let's make the most of it.",
  "No worries at all! I'm always here, rain or shine. Currently {condition} in {city}.",
  "All good! Shall we get back to the forecast? It's {temperature} and {condition} in {city} right now.",
];

// ─── Casual: What's the news / Anything interesting ──────────────
export const NEWS_RESPONSES = [
  "I only cover weather news, but here's something interesting — it's {condition} in {city} today at {temperature}!",
  "My speciality is weather, not headlines. But I can tell you there's {condition} rolling through {city} right now.",
  "No headlines from me — just forecasts! Today in {city}: {condition}, {temperature}, rain chance {rainChance} percent.",
  "Weather is my news! And today's top story: {condition} conditions across {city} with temperatures at {temperature}.",
  "I'm all weather, all the time. Today's bulletin: {condition} skies, {temperature}, and {rainChance} percent chance of rain in {city}.",
];

// ─── Casual: Are you real / Are you a robot ───────────────────────
export const ROBOT_RESPONSES = [
  "I'm Flenjo — a weather assistant. Real enough to keep you dry in {city}'s {condition} weather!",
  "I'm a smart weather companion, powered by live data from {city}. Real weather, real advice.",
  "I'm Flenjo, your AI-free weather assistant! All my advice comes from real {city} weather data, not guesswork.",
  "I'm a weather app that talks back! Fully powered by real Open-Meteo data for {city}.",
  "Think of me as a very dedicated weather friend. No feelings, but great forecasts — it's {condition} in {city} right now.",
];

// ─── Casual: Wow / Amazing / That's great ────────────────────────
export const POSITIVE_REACTION_RESPONSES = [
  "Glad you think so! The weather in {city} is {condition} today — let's hope that's great news too.",
  "Thank you! Now, shall we put that positivity to use? It's {temperature} outside — a great day to enjoy it.",
  "Brilliant! And speaking of brilliant, the UV index in {city} is {uvIndex} today — make the most of it.",
  "I love the enthusiasm! Match that energy with the {condition} weather in {city} and you're unstoppable.",
  "That's the spirit! And {city}'s {condition} conditions today are practically begging you to get outside.",
];

// ─── Casual: I love you / You're the best ────────────────────────
export const AFFECTION_RESPONSES = [
  "That's very sweet! I think you're pretty great too. Now, don't forget it's {temperature} outside — dress accordingly.",
  "Aw, you're too kind! I'll keep watching over {city}'s weather for you — that's my way of showing I care.",
  "Thank you! I feel the same way about keeping you weather-ready. It's {condition} out there — stay safe.",
  "You've made my day! In return, here's some love: rain chance in {city} is {rainChance} percent today. You're welcome.",
  "Feeling's mutual! Now let me show it by warning you — it's {temperature} in {city} right now. Dress well!",
];

// ─── All casual categories for export ────────────────────────────
export const CASUAL_CATEGORIES = {
  goodbye:          GOODBYE_RESPONSES,
  thanks:           THANKS_RESPONSES,
  howAreYou:        HOW_ARE_YOU_RESPONSES,
  compliment:       COMPLIMENT_RESPONSES,
  name:             NAME_RESPONSES,
  help:             HELP_RESPONSES,
  bored:            BORED_RESPONSES,
  joke:             JOKE_RESPONSES,
  time:             TIME_RESPONSES,
  sorry:            SORRY_RESPONSES,
  news:             NEWS_RESPONSES,
  robot:            ROBOT_RESPONSES,
  positiveReaction: POSITIVE_REACTION_RESPONSES,
  affection:        AFFECTION_RESPONSES,
};
