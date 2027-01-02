"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { STATES, loadWeather } from "@/lib/weather";

const QUICK = ["Lagos", "FCT", "Rivers", "Kano", "Oyo", "Enugu"];
const STORAGE_KEY = "nouvelles:weather-state";

function label(s) {
  return s.name === "FCT" ? "FCT (Abuja)" : `${s.name} (${s.capital})`;
}

export default function WeatherExplorer() {
  const savedState = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved && STATES.some((s) => s.name === saved) ? saved : "Lagos";
      } catch {
        return "Lagos";
      }
    },
    () => "Lagos"
  );
  const [chosenState, setChosenState] = useState(null);
  const stateName = chosenState ?? savedState;
  const [result, setResult] = useState({ forState: null, data: null, failed: false });
  const weather = result.forState === stateName ? result.data : null;
  const failed = result.forState === stateName && result.failed;

  useEffect(() => {
    let cancelled = false;
    loadWeather(stateName)
      .then((d) => {
        if (!cancelled) setResult({ forState: stateName, data: d, failed: false });
      })
      .catch(() => {
        if (!cancelled) setResult({ forState: stateName, data: null, failed: true });
      });
    return () => {
      cancelled = true;
    };
  }, [stateName]);

  function choose(name) {
    setChosenState(name);
    try {
      localStorage.setItem(STORAGE_KEY, name);
    } catch {}
  }

  const days = weather ? weather.days : [];
  const today = days[0];

  return (
    <div className="weather-widget-wrap">
      <div className="wx-controls wx-controls-compact">
        <label className="wx-label" htmlFor="wx-state">
          Choose a state
        </label>
        <select
          id="wx-state"
          className="wx-select"
          value={stateName}
          onChange={(e) => choose(e.target.value)}
        >
          {STATES.map((s) => (
            <option key={s.name} value={s.name}>
              {label(s)}
            </option>
          ))}
        </select>
        <div className="wx-quick">
          {QUICK.map((q) => (
            <button
              key={q}
              className={q === stateName ? "active" : ""}
              onClick={() => choose(q)}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="wx-glass" aria-live="polite">
        {failed ? (
          <p className="wx-glass-msg">Weather is unavailable right now. Please try again shortly.</p>
        ) : !weather ? (
          <p className="wx-glass-msg">Loading {stateName} weather…</p>
        ) : (
          <>
            <div className="wx-glass-top">
              <div className="wx-glass-temp">
                {weather.tempC}
                <span>°C</span>
              </div>
              <div className="wx-glass-place">
                <strong>
                  {weather.capital}, {weather.state}
                </strong>
                <span>{weather.condition}</span>
                {today && (
                  <span className="wx-glass-hilo">
                    H {today.high}° · L {today.low}°
                    {today.rain != null ? ` · 💧 ${today.rain}%` : ""}
                  </span>
                )}
              </div>
            </div>
            <div className="wx-glass-icon" aria-hidden="true">
              {weather.icon}
            </div>
            <div className="wx-glass-stats">
              Feels like {weather.feelsLike}° · Humidity {weather.humidity}% · Wind{" "}
              {weather.wind} km/h
            </div>
            {weather.hourly?.length > 0 && (
              <div className="wx-hourly">
                {weather.hourly.map((h, i) => (
                  <div className="wx-hour" key={`${h.time}-${i}`}>
                    <span className="wx-hour-time">{h.time}</span>
                    <span className="wx-hour-icon" aria-hidden="true">
                      {h.icon}
                    </span>
                    <strong>{h.temp}°</strong>
                    {h.rain != null && <span className="wx-hour-rain">💧{h.rain}%</span>}
                  </div>
                ))}
              </div>
            )}
            <div className="wx-glass-updated">
              Updated {weather.updated} WAT · Open-Meteo
            </div>
          </>
        )}
      </div>

      {weather && days.length > 0 && (
        <div className="wx-week wx-week-compact">
          {days.map((d) => (
            <div key={d.date} className={`wx-day-card ${d.weekend ? "is-weekend" : ""}`}>
              <strong>{d.label}</strong>
              <span aria-hidden="true">{d.icon}</span>
              <span>
                {d.high}° / {d.low}°
              </span>
              {d.rain != null && <span className="wx-rain">💧 {d.rain}%</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
