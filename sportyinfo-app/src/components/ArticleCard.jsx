import React from "react";
import CategoryTag from "./CategoryTag.jsx";
import SafeImage from "./SafeImage.jsx";
import useTilt from "./useTilt.js";

export default function ArticleCard({ article, onOpen, variant = "default" }) {
  const tilt = useTilt(5);

  return (
    <article
      className={`card card-${variant} tilt-card`}
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      onClick={() => onOpen(article)}
    >
      <div className="card-image-wrap">
        <SafeImage src={article.image} alt="" className="card-image" />
        <CategoryTag category={article.category} accent={article.accent} />
      </div>
      <div className="card-body">
        <h3 className="card-headline">{article.headline}</h3>
        {variant === "featured" && <p className="card-dek">{article.dek}</p>}
        <div className="card-meta">
          <span>{article.author}</span>
          <span className="meta-dot">·</span>
          <span>{article.date}</span>
        </div>
      </div>
    </article>
  );
}