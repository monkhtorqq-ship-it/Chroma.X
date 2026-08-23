"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="hero">
      <div className={`hero-bg ${heroLoaded ? "loaded" : ""}`} />
      <h1 className={`hero-title serif ${heroLoaded ? "loaded" : ""}`}>
        Light, held
        <br />
        <em>still.</em>
      </h1>
      <div className={`hero-sub ${heroLoaded ? "loaded" : ""}`}>
        <p>
          Documentary and portrait photography based in Ulaanbaatar &mdash;
          steppe, street, and the spaces between.
        </p>
        <span className="hero-tag">Selected works &mdash; 2021&ndash;2026</span>
      </div>
    </section>
  );
}
