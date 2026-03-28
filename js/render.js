// =========================================================================
// Render / DOM Population Functions
// =========================================================================

import { aqiColorMap, moonPhaseImages } from "./constants.js";
import { el, pickIconKey, isNight, utcToLocal } from "./utils.js";

export function populateCurrentWeather(state) {
    const { stationData, currentWeather: cw } = state;

    const locCard  = document.getElementById("locationInfo");
    const currCard = document.getElementById("currentWeather");

    currCard.innerHTML = "";
    locCard.querySelectorAll(".card-content").forEach(e => e.remove());

    locCard.append(
        el("h2", { className: "card-content", textContent: `${cw.name} (${stationData.name})` })
    );

    currCard.append(
        el("p",  { className: "card-title", textContent: "Current Weather" }),
        el("h1", { className: "temp",       textContent: `${cw.tempF}°F` }),
        el("img", { src: `images/weather/${pickIconKey(cw.condition, isNight(cw.timestamp))}` }),
        el("h2", { className: "main-data",  textContent: cw.condition, style: "color: #FFC966;" }),
        el("hr"),
        el("h3", { className: "aux-data",   textContent: `Humidity: ${cw.relHum}%` }),
        el("h3", { className: "aux-data",   textContent: `Dew Point: ${cw.dewpointF}°F` }),
        el("h3", { className: "aux-data",   textContent: `Wind: ${cw.windDir} ${cw.windMph !== 0 ? `${cw.windMph} MPH` : "Calm"}` }),
        el("h3", { className: "aux-data",   textContent: `Press: ${cw.pressInhg} inHg` }),
    );
}

export function populateCurrentDetails(state, onAstroSubmit) {
    const detailTab = document.getElementById("details");
    const aqiTab    = document.getElementById("aqitab");
    const cw        = state.currentWeather;

    detailTab.innerHTML = "";
    aqiTab.innerHTML    = "";

    const firstEntry  = state.forecast[0];
    const firstPeriod = firstEntry.day ?? firstEntry.night;

    detailTab.append(
        el("div", { id: "detailsCol" }, [
            el("p",  { className: "card-content", textContent: firstPeriod.detailedForecast }),
            el("hr"),
        ])
    );

    aqiTab.append(
        el("div", { id: "aqiCol" }, [
            el("h2", { className: "card-title", textContent: "Air Quality:" }),
            el("h2", { className: "aux-data",   textContent: "AQI:",                                                       style: "display: inline-block;" }),
            el("h2", { className: "aux-data",   textContent: `${cw.aqi[0].AQI} - ${cw.aqi[0].Category.Name}`,            style: `display: inline-block; color: ${aqiColorMap[cw.aqi[0].Category.Number]};` }),
            el("h2", { className: "aux-data",   textContent: `${cw.aqi[0].ParameterName}: ${cw.aqi[0].AQI}` }),
            el("h2", { className: "aux-data",   textContent: `${cw.aqi[1].ParameterName}: ${cw.aqi[1].AQI}` }),
            el("img", { src: `images/weather/aqi_${cw.aqi[0].Category.Number}.png` }),
            el("h2", { className: "aux-data",   textContent: `Visibility: ${cw.vis} Mi` }),
        ])
    );

    updateAstro(state.astroData, new Date().toISOString().split('T')[0]);

    document.getElementById("astroForm").addEventListener("submit", onAstroSubmit);
}

export function populateDailyForecast(state) {
    const fcastContainer = document.getElementById("forecast");
    fcastContainer.innerHTML = "";

    for (const pair of state.forecast) {
        const id      = `forcast${pair.day ? pair.day.name : pair.night.name}`;
        const newCard = el("div", { className: "card", id });
        fcastContainer.append(newCard);
        genForcastCard(id, pair, newCard);
    }
}

export function updateAstro(astroData, date) {
    const { sun, moon } = astroData;
    const smcard = document.getElementById("sunmoon");
    smcard.innerHTML = "";

    console.log(astroData);

    smcard.append(
        el("form", { id: "astroForm" }, [
            el("label",  { htmlFor: "smdate", className: "card-title", textContent: "Select a Date" }),
            el("input",  { type: "date", id: "smdate" }),
            el("button", { type: "submit", className: "card-button", innerText: "Update" }),
        ]),
        el("hr"),
        el("h2",  { className: "card-title", textContent: "Sun" }),
        el("img", { className: "fcast-img",  src: "images/weather/sun-rise-set.png" }),
        el("p",   { className: "aux-data",   textContent: `Sunrise: ${utcToLocal(sun.rise)} | Sunset: ${utcToLocal(sun.set)}` }),
        el("hr"),
        el("h2",  { className: "card-title", textContent: "Moon" }),
        el("img", { className: "fcast-img",  src: `images/weather/${moonPhaseImages[moon.phase] || "quarter.png"}` }),
        el("p",   { className: "aux-data",   textContent: `${moon.phase} | ${moon.fracillum} Illuminated` }),
        el("p",   { className: "aux-data",   textContent: `Moonrise: ${utcToLocal(moon.rise)} | Moonset: ${utcToLocal(moon.set)}` }),
        el("h2",  { className: "aux-data",   textContent: `Next Phase: ${moon.next_phase.name} on ${moon.next_phase.month}/${moon.next_phase.day}` }),
    );
}

// Internal — only used by populateDailyForecast
function genForcastCard(parentId, pair, cardEl) {
    if (pair.day && pair.night) {
        cardEl.append(
            el("h1", { className: "card-title",    textContent: pair.day.name }),
            el("h2", { className: "fcast-content", textContent: pair.day.shortForecast }),
            el("img", { className: "fcast-img",    src: `images/weather/${pickIconKey(pair.day.shortForecast)}` }),
            el("span", { className: "card-row" }, [
                el("h2", { className: "card-title",    textContent: `${pair.day.temperature}°F`,                                    style: "color: #E9967A;" }),
                el("h2", { className: "fcast-content", textContent: `${pair.day.probabilityOfPrecipitation.value}% chance precip.` }),
            ]),
            el("hr"),
            el("h1", { className: "card-title",    textContent: pair.night.name }),
            el("h2", { className: "fcast-content", textContent: pair.night.shortForecast }),
            el("span", { className: "card-row" }, [
                el("h2", { className: "card-title",    textContent: `${pair.night.temperature}°F`,                                    style: "color: #7BAFD4;" }),
                el("h2", { className: "fcast-content", textContent: `${pair.night.probabilityOfPrecipitation.value}% chance precip.` }),
            ]),
        );
        return;
    }

    if (!pair.day && !pair.night) {
        cardEl.append(el("p", { textContent: "oops couldn't load this day :(" }));
        return;
    }

    const period    = pair.day ?? pair.night;
    const nighttime = period === pair.night;

    cardEl.append(
        el("h1", { className: "card-title",    textContent: period.name }),
        el("h2", { className: "fcast-content", textContent: period.shortForecast }),
        el("img", { className: "fcast-img",    src: `images/weather/${pickIconKey(period.shortForecast, nighttime)}` }),
        el("span", { className: "card-row" }, [
            el("h2", { className: "card-title",    textContent: `${period.temperature}°F`,                                    style: `color: ${nighttime ? "#7BAFD4" : "#E9967A"};` }),
            el("h2", { className: "fcast-content", textContent: `${period.probabilityOfPrecipitation.value}% chance precip.` }),
        ]),
        el("p", { className: "fcast-content", textContent: period.detailedForecast }),
    );
}
