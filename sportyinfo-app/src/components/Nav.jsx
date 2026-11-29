import React from "react";
import Logo from "./Logo.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import WeatherWidget from "./WeatherWidget.jsx";
import { CATEGORIES } from "../data.js";

export default function Nav({ onNav, current, dark = true, theme, onToggleTheme }) {
  return (
    <header className={`site-nav ${dark ? "on-dark" : "on-light"}`}>
      <Logo dark={dark} onClick={() => onNav("home")} />
      <nav className="nav-links">
        {CATEGORIES.slice(0, 5).map((c) => (
          <button
            key={c}
            className={`nav-link ${current === c ? "active" : ""}`}
            onClick={() => onNav("category", c)}
          >
            {c}
          </button>
        ))}
        <button
          className={`nav-link ${current === "stream" ? "active" : ""}`}
          onClick={() => onNav("stream")}
        >
          Watch
        </button>
      </nav>
      <div className="nav-right">
        <WeatherWidget compact />
        {onToggleTheme && <ThemeToggle mode={theme} onToggle={onToggleTheme} />}
        <button className="nav-subscribe">Subscribe</button>
      </div>
    </header>
  );
}