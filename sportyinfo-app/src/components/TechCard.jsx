import React from "react";
import SafeImage from "./SafeImage.jsx";

export default function TechCard({ item }) {
  return (
    <div className="tech-card">
      <div className="tech-image-wrap">
        <SafeImage src={item.image} alt={item.title} className="tech-image" />
      </div>
      <div className="tech-card-body">
        <span className="tech-date">{item.date}</span>
        <h4>{item.title}</h4>
        <p>{item.blurb}</p>
      </div>
    </div>
  );
}