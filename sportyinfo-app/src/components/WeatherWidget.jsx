import React from "react";
import { WEATHER } from "../data.js";

const ICONS = {
  Sunny: "☀️",
  Cloudy: "☁️",
  "Partly Cloudy": "⛅",
  Rain: "🌧️",
};

export default function WeatherWidget({ compact = false }) {
  if (compact) {
    return (
      <div className="weather-chip">
        <span className="weather-chip-icon">{ICONS[WEATHER.condition] || "⛅"}</span>
        <span className="weather-chip-temp">{WEATHER.tempC}°C</span>
        <span className="weather-chip-city">{WEATHER.city}</span>
      </div>
    );
  }

  return (
    <div className="weather-widget">
      <div className="weather-widget-head">
        <span className="weather-live-dot" />
        <span>LIVE WEATHER BROADCAST</span>
      </div>
      <div className="weather-widget-main">
        <span className="weather-widget-icon">{ICONS[WEATHER.condition] || "⛅"}</span>
        <div>
          <div className="weather-widget-temp">{WEATHER.tempC}°C</div>
          <div className="weather-widget-condition">
            {WEATHER.condition} · {WEATHER.city}
          </div>
        </div>
      </div>
      <div className="weather-widget-range">
        H: {WEATHER.high}° &nbsp;·&nbsp; L: {WEATHER.low}° &nbsp;·&nbsp; Humidity {WEATHER.humidity}%
      </div>
      <div className="weather-forecast-row">
        {WEATHER.forecast.map((f) => (
          <div key={f.day} className="weather-forecast-item">
            <span>{f.day}</span>
            <span>{ICONS[f.condition] || "⛅"}</span>
            <span>{f.tempC}°</span>
          </div>
        ))}
      </div>
      <div className="weather-widget-updated">Updated {WEATHER.updated}</div>
    </div>
  );
}