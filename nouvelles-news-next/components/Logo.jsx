"use client";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="logo logo-round" aria-label="Nouvelles News home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-round.png" alt="" aria-hidden="true" className="logo-round-img" width="56" height="56" />
      <span className="logo-round-text">
        <span className="logo-round-name">nouvelles</span>
        <span className="logo-round-news">NEWS</span>
      </span>
    </Link>
  );
}