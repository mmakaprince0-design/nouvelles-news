"use client";
import React from "react";

export default function ThemeToggle({ mode, onToggle }) {
  const isNight = mode === "night";
  return (
    <button
      className="theme-toggle"
      onClick={onToggle}
      aria-label={isNight ? "Switch to light mode" : "Switch to night mode"}
      title={isNight ? "Switch to light mode" : "Switch to night mode"}
    >
      <span className={`theme-toggle-track ${isNight ? "is-night" : ""}`}>
        <span className="theme-toggle-thumb">{isNight ? "" : ""}</span>
      </span>
    </button>
  );
}