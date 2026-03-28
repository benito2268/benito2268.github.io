// =========================================================================
// Constants / Lookup Tables
// =========================================================================

export const weatherIconMap = [
    { iconKey: "storm_icon.png",        keywords: ["thunderstorm", "t-storm", "thunderstorms"] },
    { iconKey: "hail_icon.png",         keywords: ["hail"] },
    { iconKey: "frost_icon.png",        keywords: ["frost", "patchy frost", "widespread frost", "cold"] },
    { iconKey: "sleet_icon.png",        keywords: ["sleet", "ice pellets", "freezing rain", "freezing drizzle", "freezing spray"] },
    { iconKey: "light_snow_icon.png",   keywords: ["flurries", "light snow"] },
    { iconKey: "snow_icon.png",         keywords: ["snow", "snow showers", "blizzard", "blowing snow"] },
    { iconKey: "light_rain_icon.png",   keywords: ["light rain", "drizzle"] },
    { iconKey: "rain_icon.png",         keywords: ["rain", "showers", "heavy rain"] },
    { iconKey: "fog_icon.png",          keywords: ["fog", "dense fog", "patchy fog", "areas fog", "haze", "smoke", "patchy haze", "areas smoke", "mist"] },
    { iconKey: "wind_icon.png",         keywords: ["wind", "blowing dust", "blowing sand"] },
    { iconKey: "cloud_icon.png",        keywords: ["cloudy", "mostly cloudy", "overcast", "mostly overcast"] },
    { iconKey: "partly_sunny_icon.png", keywords: ["partly cloudy", "partly sunny"] },
    { iconKey: "sun_icon.png",          keywords: ["sunny", "clear", "mostly clear", "becoming sunny"] },
    { iconKey: "missing",               keywords: [] }, // fallback
];

export const moonPhaseImages = {
    "New Moon":        "new_moon.png",
    "Waxing Crescent": "quarter.png",
    "First Quarter":   "quarter.png",
    "Waxing Gibbous":  "gibbous.png",
    "Full Moon":       "full_moon.png",
    "Waning Gibbous":  "gibbous.png",
    "Last Quarter":    "quarter.png",
    "Waning Crescent": "quarter.png",
};

export const aqiColorMap = [
    "#000000", // fallback (black)
    "#20AD00", // green    — good
    "#FFD000", // yellow   — moderate
    "#FF9D00", // orange   — USG
    "#FF3700", // red      — unhealthy
    "#FB00FF", // purple   — very unhealthy
    "#910000", // deep red — hazardous
];
