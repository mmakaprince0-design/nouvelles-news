"use client";
import React from "react";

export default function Dateline({ label, dark }) {
  return (
    <div className="dateline">
      <span className="dateline-rule" />
      <span className={`dateline-label ${dark ? "on-dark" : "on-light"}`}>{label}</span>
    </div>
  );
}