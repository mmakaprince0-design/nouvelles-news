import React from "react";
import SafeImage from "./SafeImage.jsx";
import useTilt from "./useTilt.js";

export default function MovieCard({ movie }) {
  const tilt = useTilt(6);

  return (
    <div className="movie-card tilt-card" ref={tilt.ref} onMouseMove={tilt.onMouseMove} onMouseLeave={tilt.onMouseLeave}>
      <div className="movie-poster-wrap">
        <SafeImage src={movie.poster} alt={movie.title} className="movie-poster" />
        <span className="movie-release-badge">{movie.releaseDate}</span>
      </div>
      <div className="movie-card-body">
        <span className="movie-genre">{movie.genre}</span>
        <h4>{movie.title}</h4>
        <p>{movie.tagline}</p>
      </div>
    </div>
  );
}