"use client";

import { useMemo, useState } from "react";
import { IMAGES } from "@/lib/images";
import { useReveal } from "@/lib/useReveal";
import Lightbox from "./Lightbox";

const CATEGORIES = ["All", ...Array.from(new Set(IMAGES.map((i) => i.cat)))];

function Frame({ img, index, onOpen }) {
  const [ref, visible] = useReveal();
  const num = String(index + 1).padStart(2, "0");

  return (
    <div
      ref={ref}
      className="frame"
      onClick={() => onOpen(img)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transitionDelay: `${(index % 4) * 90}ms`,
      }}
    >
      <div className="frame-img-wrap">
        <img
          src={img.src || `https://picsum.photos/seed/${img.seed}/900/1150?grayscale`}
          alt={img.title}
          loading="lazy"
        />
        <div className="frame-overlay" />
      </div>
      <div className="frame-meta">
        <span className="frame-num">N&deg;{num}</span>
        <span className="frame-title">{img.title}</span>
        <span className="frame-cat">{img.cat}</span>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [activeCat, setActiveCat] = useState("All");
  const [lightboxImg, setLightboxImg] = useState(null);

  const filtered = useMemo(
    () => (activeCat === "All" ? IMAGES : IMAGES.filter((i) => i.cat === activeCat)),
    [activeCat]
  );

  return (
    <div id="work">
      <div className="section-label">
        <span className="n serif">01</span>
        <h2>Selected work</h2>
        <div className="line" />
      </div>

      <div className="filter-row">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeCat === cat ? "active" : ""}`}
            onClick={() => setActiveCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="gallery-strip-wrap">
        <div
          className="gallery-strip-track"
          style={{ animationPlayState: activeCat === "All" ? "running" : "paused" }}
        >
          {[...filtered, ...filtered].map((img, i) => (
            <Frame
              img={img}
              index={i % filtered.length}
              key={`${img.seed}-${i}`}
              onOpen={setLightboxImg}
            />
          ))}
        </div>
      </div>

      <Lightbox image={lightboxImg} onClose={() => setLightboxImg(null)} />
    </div>
  );
}