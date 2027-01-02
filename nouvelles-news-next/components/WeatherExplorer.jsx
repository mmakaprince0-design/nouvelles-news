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
  const first = days.findIndex((d) => d.weekend);
  const weekendDays =
    first === -1 ? [] : days.slice(first, first + 2).filter((d) => d.weekend);

  return (
    <div className="weather-explorer">
      <div className="wx-left">
        <div className="wx-controls">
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

        <div className="wx-card">
          {failed ? (
            <p>Weather is unavailable right now. Please try again shortly.</p>
          ) : !weather ? (
            <p aria-live="polite">Loading {stateName} weather…</p>
          ) : (
            <>
              <div className="wx-head">
                <span className="weather-live-dot" />
                <span>LIVE · {weather.state.toUpperCase()}</span>
              </div>
              <div className="wx-sub">{weather.capital}</div>
              <div className="wx-main">
                <span className="wx-icon">{weather.icon}</span>
                <div>
                  <div className="wx-temp">{weather.tempC}°C</div>
                  <div className="wx-cond">{weather.condition}</div>
                </div>
              </div>
              <div className="wx-stats">
                Feels like {weather.feelsLike}° · Humidity {weather.humidity}% · Wind{" "}
                {weather.wind} km/h
              </div>
              <div className="wx-updated">Updated {weather.updated} · Open-Meteo</div>
            </>
          )}
        </div>
      </div>

      <div className="wx-right">
        {weather && (
          <>
            <h3 className="wx-heading">
              {weekendDays.length === 1 ? "This weekend" : "This weekend"} in {weather.state}
            </h3>
            <div className="wx-weekend">
              {weekendDays.map((d) => (
                <div className="wx-weekend-card" key={d.date}>
                  <span className="wx-day">{d.long}</span>
                  <span className="wx-date">{d.dateText}</span>
                  <span className="wx-weekend-icon">{d.icon}</span>
                  <span className="wx-weekend-temp">
                    {d.high}° / {d.low}°
                  </span>
                  <span className="wx-weekend-cond">{d.condition}</span>
                  {d.rain != null && <span className="wx-rain">💧 {d.rain}% chance of rain</span>}
                </div>
              ))}
            </div>

            <h3 className="wx-heading">7-day outlook</h3>
            <div className="wx-week">
              {days.map((d) => (
                <div
                  key={d.date}
                  className={`wx-day-card ${d.weekend ? "is-weekend" : ""}`}
                >
                  <strong>{d.label}</strong>
                  <span>{d.icon}</span>
                  <span>
                    {d.high}° / {d.low}°
                  </span>
                  {d.rain != null && <span className="wx-rain">💧 {d.rain}%</span>}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}