// =========================================================================
// Main — State, Orchestration, Event Listeners
// =========================================================================

import { getCoords, getStationData, getAstroData, getCurrentCond, fetchForecast } from "./api.js";
import { populateCurrentWeather, populateCurrentDetails, populateDailyForecast, updateAstro } from "./render.js";
import { el } from "./utils.js";

// --- Global State ---

const state = {
    location:       null,
    stationData:    null,
    currentWeather: null,
    forecast:       null,
    astroData:      null,
};

// --- Orchestration ---

async function fetchWeather() {
    const today = new Date().toISOString().split('T')[0];

    const [current, forecast, astro] = await Promise.all([
        getCurrentCond(state.stationData.name, state.location),
        fetchForecast(state.stationData.forecastURL),
        getAstroData(today, state.location.lat, state.location.lon),
    ]);

    state.currentWeather = current;
    state.forecast       = forecast;
    state.astroData      = astro;

    populateCurrentWeather(state);
    populateDailyForecast(state);
    populateCurrentDetails(state, async (e) => {
        e.preventDefault();
        const dateInput  = document.getElementById("smdate");
        state.astroData  = await getAstroData(dateInput.value, state.location.lat, state.location.lon);
        updateAstro(state.astroData, dateInput.value);
    });

    console.log("Weather data loaded:", state);
}

// --- Event Listeners ---

let lastClickedButton = null;

document.getElementById("defaultCityForm").addEventListener("click", (e) => {
    if (e.target.type === "submit") lastClickedButton = e.target.value;
});

document.getElementById("defaultCityForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const city = document.getElementById("cityInput").value.trim();

    try {
        const coords = await getCoords(city);
        if (!coords?.[0]) throw new Error("No coordinates found");

        state.location    = { lat: coords[0].lat, lon: coords[0].lon };
        state.stationData = await getStationData(coords[0].lat, coords[0].lon);

        if (lastClickedButton === "set-default") {
            localStorage.setItem("stationData", JSON.stringify(state.stationData));
            localStorage.setItem("location",    JSON.stringify(state.location));
        }

        fetchWeather();
        document.getElementById("cityInput").value = "";

    } catch (err) {
        console.error("Error setting default city:", err);
        alert("Could not load weather for that city.");
    }

    lastClickedButton = null;
});

window.addEventListener("DOMContentLoaded", () => {
    try {
        const cachedStation  = localStorage.getItem("stationData");
        const cachedLocation = localStorage.getItem("location");

        if (cachedStation && cachedLocation) {
            state.stationData = JSON.parse(cachedStation);
            state.location    = JSON.parse(cachedLocation);
            fetchWeather();
        } else {
            document.getElementById("locationInfo").append(
                el("h2", { className: "card-content", textContent: "You have not selected a default city, please enter one..." })
            );
        }
    } catch (err) {
        console.error(err);
        localStorage.removeItem("stationData");
        localStorage.removeItem("location");
    }
});

document.querySelectorAll('.tab-button').forEach(button => {
    button.addEventListener('click', () => {
        const target = button.dataset.tab;
        document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
        button.classList.add('active');
        document.getElementById(target).classList.add('active');
    });
});
