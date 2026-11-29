"use client";
import React from "react";

export default function CategoryTag({ category, accent }) {
  return <span className={`tag tag-${accent}`}>{category}</span>;
}