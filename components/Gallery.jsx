"use client";

import { useMemo, useState } from "react";
import { IMAGES } from "@/lib/images";
import Lightbox from "./Lightbox";

const CATEGORIES = ["ALL", ...Array.from(new Set(IMAGES.map((i) => i.cat)))];
const COLUMN_COUNT = 4;

function Frame({ img, onOpen }) {
  return (
    <div
      className="group cursor-pointer relative mb-4 overflow-hidden w-full"
      onClick={() => onOpen(img)}
    >
      <div className="relative w-full overflow-hidden bg-neutral-100">
        <img
          src={img.src || `https://picsum.photos/seed/${img.seed}/700/900`}
          alt={img.title}
          loading="lazy"
          className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
          <span className="bg-white/90 backdrop-blur-sm text-black font-semibold text-xs tracking-[0.2em] uppercase px-4 py-2 shadow-sm transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            {img.title}
          </span>
        </div>
      </div>
    </div>
  );
}

function Column({ images, direction, speed, onOpen }) {
  const repeatCount = Math.max(4, Math.ceil(12 / (images.length || 1)));
  const multipliedImages = Array(repeatCount).fill(images).flat();

  const animationClass = direction === "up" ? "animate-scroll-up" : "animate-scroll-down";

  return (
    <div className="flex-1 overflow-hidden h-[88vh] relative">
      <div
        className={`gallery-track flex flex-col ${animationClass}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {multipliedImages.map((img, i) => (
          <Frame img={img} onOpen={onOpen} key={`${img.seed || i}-${i}`} />
        ))}
      </div>
    </div>
  );
}

export default function Gallery() {
  const [activeCat, setActiveCat] = useState("ALL");
  const [lightboxImg, setLightboxImg] = useState(null);

  const filtered = useMemo(
    () => (activeCat === "ALL" ? IMAGES : IMAGES.filter((i) => i.cat === activeCat)),
    [activeCat]
  );

  const columns = useMemo(() => {
    const cols = Array.from({ length: COLUMN_COUNT }, () => []);
    if (!filtered.length) return cols;

    filtered.forEach((img, i) => {
      cols[i % COLUMN_COUNT].push(img);
    });

    return cols.map((col) => (col.length ? col : filtered));
  }, [filtered]);

  const handleNextImage = () => {
    if (!lightboxImg) return;
    const currentIndex = filtered.findIndex((img) => img.seed === lightboxImg.seed || img.id === lightboxImg.id);
    const nextIndex = (currentIndex + 1) % filtered.length;
    setLightboxImg(filtered[nextIndex]);
  };

  const handlePrevImage = () => {
    if (!lightboxImg) return;
    const currentIndex = filtered.findIndex((img) => img.seed === lightboxImg.seed || img.id === lightboxImg.id);
    const prevIndex = (currentIndex - 1 + filtered.length) % filtered.length;
    setLightboxImg(filtered[prevIndex]);
  };

  return (
    <div className="w-full bg-white min-h-screen text-black px-4 md:px-8 py-4 overflow-hidden">
      {/* Category filter */}
      <div className="flex flex-wrap gap-6 mb-6 border-b border-neutral-200 pb-4 text-xs tracking-[0.15em] uppercase font-medium">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`transition-colors duration-200 cursor-pointer ${
              activeCat === cat
                ? "text-black border-b border-black pb-1 font-bold"
                : "text-neutral-400 hover:text-black"
            }`}
            onClick={() => setActiveCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 4 Баганатай Y-урсгал */}
      <div className="flex gap-4 w-full">
        {columns.map((col, i) => (
          <Column
            key={i}
            images={col}
            direction={i % 2 === 0 ? "up" : "down"}
            speed={35}
            onOpen={setLightboxImg}
          />
        ))}
      </div>

      <Lightbox
        image={lightboxImg}
        onClose={() => setLightboxImg(null)}
        onNext={handleNextImage}
        onPrev={handlePrevImage}
      />
    </div>
  );
}