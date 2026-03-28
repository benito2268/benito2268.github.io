// =========================================================================
// Utility / Helper Functions
// =========================================================================

import { weatherIconMap } from "./constants.js";

// --- Unit Conversions ---

export const CtoF     = (c)   => Math.round(c * (9 / 5) + 32);
export const KphToMph = (kph) => Math.round(kph / 1.609);
export const MtoMi    = (m)   => Math.round(m / 1609);
export const PaToInhg = (pa)  => pa / 3386;

export function DegToCardinal(deg) {
    const dirs = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
    return dirs[Math.round(deg / 22.5) % 16];
}

export function isNight(timestamp) {
    const h = new Date(timestamp).getHours();
    return h < 6 || h >= 20;
}

export function utcToLocal(utcTimeStr) {
    if (!utcTimeStr) return null;
    const [hours, minutes] = utcTimeStr.split(':').map(Number);
    const now = new Date();
    const utcDate = new Date(Date.UTC(
        now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(),
        hours, minutes
    ));
    return utcDate.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true });
}

export function pickIconKey(forecastText, isNighttime) {
    const text = forecastText.toLowerCase();
    for (const entry of weatherIconMap) {
        for (const kw of entry.keywords) {
            if (text.includes(kw)) {
                const base = entry.iconKey;
                if (isNighttime && (base === "sun_icon.png" || base === "partly_cloudy_icon.png")) {
                    return `${base.split('.')[0]}_night.png`;
                }
                return base;
            }
        }
    }
    return "missing.png"; // fallback
}

// --- DOM Helper ---

/** Shorthand element factory. */
export function el(tag, props = {}, children = []) {
    const e = document.createElement(tag);
    Object.assign(e, props);
    for (const child of children) e.append(child);
    return e;
}
