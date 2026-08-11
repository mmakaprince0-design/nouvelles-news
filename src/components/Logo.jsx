import React from "react";

export default function Logo({ dark = true, onClick }) {
  return (
    <div className={`logo ${dark ? "on-dark" : "on-light"}`} onClick={onClick} role="button" tabIndex={0}>
      <span className="logo-mark">N</span>
      <span className="logo-word">Nouvelles</span>
    </div>
  );
}