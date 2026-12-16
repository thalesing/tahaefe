/**
 * J.A.R.V.I.S. Core Blue — Open-Meteo Hava Durumu Modülü (Karabük)
 * ------------------------------------------------------------------
 * - Modern Open-Meteo `current=` API'sini kullanır (eski endpoint fallback'li).
 * - AbortController ile zaman aşımı koruması içerir.
 * - Hata veya çevrimdışı durumda "SAT LINK ERROR" yerine localStorage önbelleği
 *   veya zarif "SIGNAL STANDBY" gösterimi sunar.
 */
(function () {
    const cfg = window.JARVIS_CONFIG;
    const state = {
        temp: null,
        code: null,
        wind: null,
        source: "connecting", // 'live' | 'cache' | 'standby' | 'connecting'
        updatedAt: null
    };

    function getLang() {
        return (window.JARVIS_APP && window.JARVIS_APP.getLang) ? window.JARVIS_APP.getLang() : "tr";
    }

    function getDict() {
        const lang = getLang();
        return (window.JARVIS_I18N && window.JARVIS_I18N[lang]) || window.JARVIS_I18N.tr;
    }

    function readCache() {
        try {
            const raw = localStorage.getItem(cfg.weather.cacheKey);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (typeof parsed.temp !== "number" || typeof parsed.code !== "number") return null;
            return parsed;
        } catch (e) {
            return null;
        }
    }

    function writeCache(payload) {
        try {
            localStorage.setItem(cfg.weather.cacheKey, JSON.stringify(payload));
        } catch (e) {
            // Storage quota / private mode — sessizce yoksay
        }
    }

    async function fetchWithTimeout(url, timeoutMs) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);
        try {
            const response = await fetch(url, {
                signal: controller.signal,
                headers: { Accept: "application/json" }
            });
            if (!response.ok) {
                throw new Error("HTTP " + response.status);
            }
            return await response.json();
        } finally {
            clearTimeout(timer);
        }
    }

    function parseOpenMeteo(data) {
        if (data && data.current && typeof data.current.temperature_2m === "number") {
            return {
                temp: Math.round(data.current.temperature_2m * 10) / 10,
                code: Number(data.current.weather_code ?? 0),
                wind: typeof data.current.wind_speed_10m === "number" ? Math.round(data.current.wind_speed_10m) : null
            };
        }
        if (data && data.current_weather && typeof data.current_weather.temperature === "number") {
            return {
                temp: Math.round(data.current_weather.temperature * 10) / 10,
                code: Number(data.current_weather.weathercode ?? 0),
                wind: typeof data.current_weather.windspeed === "number" ? Math.round(data.current_weather.windspeed) : null
            };
        }
        return null;
    }

    function getConditionText(code, dict) {
        if (dict.weatherCodes && Object.prototype.hasOwnProperty.call(dict.weatherCodes, code)) {
            return dict.weatherCodes[code];
        }
        return getLang() === "en" ? "NOMINAL" : "NORMAL";
    }

    function render() {
        const el = document.getElementById("hud-weather");
        if (!el) return;
        const dict = getDict();

        el.classList.remove("weather-live", "weather-cache", "weather-standby");

        if (state.source === "live" && state.temp !== null) {
            const cond = getConditionText(state.code, dict);
            el.textContent = `${cond} / ${state.temp}°C`;
            el.classList.add("weather-live");
            el.title = state.wind !== null ? `Karabük · Wind: ${state.wind} km/h` : "Karabük · Live Telemetry";
            return;
        }

        if (state.source === "cache" && state.temp !== null) {
            const cond = getConditionText(state.code, dict);
            el.textContent = `${cond} / ${state.temp}°C · ${dict.hud.weatherCachedTag}`;
            el.classList.add("weather-cache");
            el.title = "Cached telemetry (Open-Meteo standby)";
            return;
        }

        if (state.source === "standby") {
            el.textContent = dict.hud.weatherStandby;
            el.classList.add("weather-standby");
            el.title = "Karabük 41.20°N, 32.62°E · Telemetry Standby";
            return;
        }

        el.textContent = dict.hud.weatherConnecting;
    }

    async function refresh() {
        const lat = cfg.location.latitude;
        const lon = cfg.location.longitude;
        const primaryUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m&timezone=auto`;
        const fallbackUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`;

        // Önce varsa önbellekten hızlı ilk gösterim yap (ekran CONNECTING'de beklemesin)
        const cached = readCache();
        if (cached && state.source === "connecting") {
            state.temp = cached.temp;
            state.code = cached.code;
            state.wind = cached.wind ?? null;
            state.updatedAt = cached.updatedAt || null;
            state.source = "cache";
            render();
        }

        let parsed = null;
        try {
            const data = await fetchWithTimeout(primaryUrl, cfg.weather.timeoutMs);
            parsed = parseOpenMeteo(data);
        } catch (primaryErr) {
            try {
                const data = await fetchWithTimeout(fallbackUrl, cfg.weather.timeoutMs);
                parsed = parseOpenMeteo(data);
            } catch (fallbackErr) {
                parsed = null;
            }
        }

        if (parsed) {
            state.temp = parsed.temp;
            state.code = parsed.code;
            state.wind = parsed.wind;
            state.updatedAt = Date.now();
            state.source = "live";
            writeCache({
                temp: state.temp,
                code: state.code,
                wind: state.wind,
                updatedAt: state.updatedAt
            });
            render();
            return;
        }

        // Fetch başarısızsa: önbellek varsa onu koru, yoksa zarif SIGNAL STANDBY göster
        if (cached) {
            state.temp = cached.temp;
            state.code = cached.code;
            state.wind = cached.wind ?? null;
            state.updatedAt = cached.updatedAt || null;
            state.source = "cache";
        } else {
            state.source = "standby";
        }
        render();
    }

    function getSummary() {
        const dict = getDict();
        if (state.source === "live" && state.temp !== null) {
            return `${getConditionText(state.code, dict)} / ${state.temp}°C (LIVE)`;
        }
        if (state.source === "cache" && state.temp !== null) {
            return `${getConditionText(state.code, dict)} / ${state.temp}°C (${dict.hud.weatherCachedTag})`;
        }
        return dict.hud.weatherStandby;
    }

    window.JARVIS_WEATHER = {
        refresh,
        render,
        getSummary,
        getState: () => ({ ...state })
    };
})();
