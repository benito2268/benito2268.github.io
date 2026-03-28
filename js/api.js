// =========================================================================
// API / Data-Fetching
// =========================================================================

import { CtoF, KphToMph, MtoMi, PaToInhg, DegToCardinal } from "./utils.js";

const BASE_URL = "https://weather.benitobox.net";

async function getData(url) {
    const response = await fetch(url);
    if (!response.ok) {
        console.log(url, response);
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
}

export const getCoords      = (cityName)       => getData(`${BASE_URL}/geocode?q=${cityName}`);
export const getStationData = (lat, lon)       => getData(`${BASE_URL}/station?lat=${lat}&lon=${lon}`);
export const getAstroData   = (date, lat, lon) => getData(`${BASE_URL}/astro?lat=${lat}&lon=${lon}&date=${date}`);

export async function getCurrentCond(station, location) {
    const [obsResp, aqiData] = await Promise.all([
        fetch(`https://api.weather.gov/stations/${station}/observations/latest`).then(r => r.json()),
        fetch(`${BASE_URL}/aqi?lat=${location.lat}&lon=${location.lon}`).then(r => r.json()),
    ]);

    const raw = obsResp.properties;
    return {
        tempF:     CtoF(raw.temperature.value),
        dewpointF: CtoF(raw.dewpoint.value),
        windMph:   KphToMph(raw.windSpeed.value),
        windDir:   DegToCardinal(raw.windDirection.value),
        pressInhg: PaToInhg(raw.barometricPressure.value).toFixed(2),
        relHum:    Math.round(raw.relativeHumidity.value * 10) / 10,
        vis:       MtoMi(raw.visibility.value),
        aqi:       aqiData,
        condition: raw.textDescription,
        name:      raw.stationName,
        timestamp: raw.timestamp,
    };
}

export async function fetchForecast(url) {
    const data = await fetch(url).then(r => r.json());
    return pairForecasts(data.properties.periods);
}

/** Pairs day/night forecast periods into {day, night} objects. */
function pairForecasts(periods) {
    const pairs = [];
    let currentPair = {};

    for (const p of periods) {
        if (!p.isDaytime) {
            if (currentPair.day) {
                currentPair.night = p;
                pairs.push(currentPair);
                currentPair = {};
            } else {
                pairs.push({ night: p });
            }
        } else {
            if (currentPair.day) pairs.push(currentPair);
            currentPair = { day: p };
        }
    }

    // Handle trailing unpaired day (e.g. last period is a day with no night)
    if (currentPair.day && !currentPair.night) pairs.push(currentPair);

    return pairs;
}
