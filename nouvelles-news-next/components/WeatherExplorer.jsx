"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { STATES, loadWeather } from "@/lib/weather";

const QUICK = ["Lagos", "FCT", "Rivers", "Kano", "Oyo", "Enugu"];
const STORAGE_KEY = "nouvelles:weather-state";

function label(s) {
  return s.name === "FCT" ? "FCT (Abuja)" : `${s.name} (${s.capital})`;
}

/* Real premium weather icon: layered SVG illustration (sun + cloud +
   rain/snow/lightning/fog), drawn per condition — no emoji. */
export function WeatherIcon({ kind = "partly", size = 150 }) {
  const sun = ["clear", "mostly", "partly", "drizzle"].includes(kind);
  const cloud = kind !== "clear";
  const rain = ["rain", "showers", "drizzle", "storm"].includes(kind);
  const id = `${kind}-${size}`;
  return (
    <svg className="wx-icon-svg" width={size} height={size * 0.78} viewBox="0 0 200 156" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`sun-${id}`} cx="42%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#FFE9A8" />
          <stop offset="55%" stopColor="#FFB340" />
          <stop offset="100%" stopColor="#F07D12" />
        </radialGradient>
        <linearGradient id={`cloud-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#DCE8FA" />
          <stop offset="100%" stopColor="#A9C2E8" />
        </linearGradient>
        <linearGradient id={`cloud2-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EDF3FE" />
          <stop offset="100%" stopColor="#8FA9D6" />
        </linearGradient>
      </defs>
      {sun && (
        <>
          <circle cx="138" cy="52" r="46" fill="#FFB340" opacity="0.28" />
          <circle cx="138" cy="52" r="34" fill={`url(#sun-${id})`} />
        </>
      )}
      {cloud && (
        <>
          <path d="M58 122a30 30 0 0 1-4-59.7A44 44 0 0 1 139 48a34 34 0 0 1 22 30.6A28 28 0 0 1 148 122Z" fill={`url(#cloud2-${id})`} opacity="0.75" transform="translate(10 -8) scale(0.94)" />
          <path d="M52 128a32 32 0 0 1-5-63.6A47 47 0 0 1 138 50a36 36 0 0 1 23 32.4A29 29 0 0 1 148 128Z" fill={`url(#cloud-${id})`} />
          <ellipse cx="96" cy="82" rx="42" ry="16" fill="#FFFFFF" opacity="0.55" />
        </>
      )}
      {kind === "fog" && (
        <g stroke="#BFD8FF" strokeWidth="7" strokeLinecap="round" opacity="0.85">
          <path d="M38 136h124" />
          <path d="M58 150h96" />
        </g>
      )}
      {rain && kind !== "storm" && (
        <g stroke="#6FB7FF" strokeWidth="7" strokeLinecap="round">
          <path d="M70 136l-6 14" />
          <path d="M104 136l-6 14" />
          <path d="M138 136l-6 14" />
        </g>
      )}
      {kind === "storm" && <path d="M104 124l-16 24h14l-8 18 26-28h-15l10-14Z" fill="#FFD23F" stroke="#F07D12" strokeWidth="2" />}
      {kind === "snow" && (
        <g fill="#FFFFFF">
          <circle cx="70" cy="142" r="5" />
          <circle cx="104" cy="148" r="5" />
          <circle cx="138" cy="142" r="5" />
        </g>
      )}
    </svg>
  );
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
      {/* ONE widget: selector, current, icon, hourly, 7-day all inside */}
      <div className="wx-glass wx-one" aria-live="polite">
        <div className="wx-one-controls">
          <label className="wx-one-label" htmlFor="wx-state">Nigeria weather</label>
          <select id="wx-state" className="wx-one-select" value={stateName} onChange={(e) => choose(e.target.value)} aria-label="Choose a state">
            {STATES.map((s) => (
              <option key={s.name} value={s.name}>{label(s)}</option>
            ))}
          </select>
        </div>
        <div className="wx-one-quick" role="group" aria-label="Quick states">
          {QUICK.map((q) => (
            <button key={q} type="button" className={q === stateName ? "active" : ""} onClick={() => choose(q)} aria-pressed={q === stateName}>
              {q}
            </button>
          ))}
        </div>

        {failed ? (
          <p className="wx-glass-msg">Weather is unavailable right now. Please try again shortly.</p>
        ) : !weather ? (
          <p className="wx-glass-msg">Loading {stateName} weather…</p>
        ) : (
          <>
            <div className="wx-glass-top">
              <div className="wx-glass-temp">{weather.tempC}<span>°C</span></div>
              <div className="wx-glass-place">
                <strong>{weather.capital}, {weather.state}</strong>
                <span>{weather.condition}</span>
                {today && (
                  <span className="wx-glass-hilo">
                    H {today.high}° · L {today.low}°{today.rain != null ? ` · Rain ${today.rain}%` : ""}
                  </span>
                )}
              </div>
            </div>
            <div className="wx-glass-icon"><WeatherIcon kind={weather.kind} size={168} /></div>
            <div className="wx-glass-stats">
              Feels like {weather.feelsLike}° · Humidity {weather.humidity}% · Wind {weather.wind} km/h
            </div>
            {weather.hourly?.length > 0 && (
              <div className="wx-hourly wx-hourly-one">
                {weather.hourly.map((h, i) => (
                  <div className="wx-hour" key={`${h.time}-${i}`}>
                    <span className="wx-hour-time">{h.time}</span>
                    <WeatherIcon kind={h.kind} size={34} />
                    <strong>{h.temp}°</strong>
                    {h.rain != null && <span className="wx-hour-rain">{h.rain}%</span>}
                  </div>
                ))}
              </div>
            )}
            {days.length > 0 && (
              <details className="wx-week-details">
                <summary>7-day forecast</summary>
                <div className="wx-week-one">
                  {days.map((d) => (
                    <div key={d.date} className={`wx-day-one ${d.weekend ? "is-weekend" : ""}`}>
                      <strong>{d.label}</strong>
                      <WeatherIcon kind={d.kind} size={36} />
                      <span>{d.high}° / {d.low}°</span>
                      {d.rain != null && <span className="wx-rain">Rain {d.rain}%</span>}
                    </div>
                  ))}
                </div>
              </details>
            )}
            <div className="wx-glass-updated">Updated {weather.updated} WAT · Source: Open-Meteo</div>
          </>
        )}
      </div>
    </div>
  );
}
