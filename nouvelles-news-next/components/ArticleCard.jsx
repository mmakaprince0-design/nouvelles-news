"use client";
import Link from "next/link";
import CategoryTag from "./CategoryTag.jsx";
import SafeImage from "./SafeImage.jsx";
import useTilt from "./useTilt.js";
import { categoryFallbackImage } from "../lib/article-images";
import { articleImageAlt } from "../lib/image-alt";

export default function ArticleCard({ article, variant = "default" }) {
  const { ref: tiltRef, onMouseMove: tiltMove, onMouseLeave: tiltLeave } = useTilt(5);

  return (
    <Link href={`/article/${article.slug}/`} className="card-link">
      <article
        className={`card card-${variant} tilt-card`}
        ref={tiltRef}
        onMouseMove={tiltMove}
        onMouseLeave={tiltLeave}
      >
        <div className="card-image-wrap">
          <SafeImage src={article.image} alt={articleImageAlt(article)} className="card-image" fallbackSrc={categoryFallbackImage(article.category)} />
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
    </Link>
  );
}