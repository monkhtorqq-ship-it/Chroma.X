"use client";

import { useEffect, useMemo, useState } from "react";
import { SEED_IMAGES } from "@/lib/images";
import Lightbox from "./Lightbox";

const LINE_ORDER = ["Dog", "Cat", "Butterfly", "Dota2"];

function Frame({ img, onOpen }) {
  const [broken, setBroken] = useState(false);
  const fallback = `https://picsum.photos/seed/${img.seed || img.id || img.title || "chroma"}/700/900`;
  return (
    <div
      className="group cursor-pointer relative mb-3 md:mb-4 overflow-hidden w-full"
      onClick={() => onOpen(img)}
    >
      <div className="relative w-full overflow-hidden bg-neutral-100">
        <img
          src={broken ? fallback : img.src || fallback}
          alt={img.title || "Gallery image"}
          loading="lazy"
          onError={() => setBroken(true)}
          className="w-full min-h-[160px] h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
          <span className="bg-white/90 backdrop-blur-sm text-black font-semibold text-[10px] md:text-xs tracking-[0.2em] uppercase px-3 py-1.5 md:px-4 md:py-2 shadow-sm transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            {img.title}
          </span>
        </div>
      </div>
    </div>
  );
}

function Column({ images, direction, speed, onOpen }) {
  const repeatCount = Math.max(6, Math.ceil(16 / (images.length || 1)));
  const multipliedImages = Array(repeatCount).fill(images).flat();

  const animationClass = direction === "up" ? "animate-scroll-up" : "animate-scroll-down";

  return (
    <div className="flex-1 overflow-hidden h-[78vh] md:h-[80vh] xl:h-[90vh] relative">
      <div
        className={`gallery-track flex flex-col will-change-transform ${animationClass}`}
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
  const [images, setImages] = useState(SEED_IMAGES);
  const [lightboxImg, setLightboxImg] = useState(null);

  useEffect(() => {
    fetch("/api/images")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setImages(data);
      })
      .catch(() => {
        /* database not set up yet — keep showing seed images */
      });
  }, []);

  // Each line/column is dedicated to exactly one category, in this fixed order.
  const lines = useMemo(() => {
    return LINE_ORDER.map((cat) => {
      const matches = images.filter(
        (img) => (img.cat || "").toLowerCase() === cat.toLowerCase()
      );
      // Never mix categories: an empty line stays empty (placeholders only)
      const placeholders = Array.from({ length: 4 }, (_, n) => ({
        seed: `${cat.toLowerCase()}-ph-${n}`,
        title: cat,
        cat,
      }));
      return { cat, images: matches.length ? matches : placeholders };
    });
  }, [images]);

  const flatOrdered = useMemo(() => lines.flatMap((l) => l.images), [lines]);

  const handleNextImage = () => {
    if (!lightboxImg) return;
    const currentIndex = flatOrdered.findIndex(
      (img) => (img.seed && img.seed === lightboxImg.seed) || (img.id && img.id === lightboxImg.id)
    );
    const nextIndex = (currentIndex + 1) % flatOrdered.length;
    setLightboxImg(flatOrdered[nextIndex]);
  };

  const handlePrevImage = () => {
    if (!lightboxImg) return;
    const currentIndex = flatOrdered.findIndex(
      (img) => (img.seed && img.seed === lightboxImg.seed) || (img.id && img.id === lightboxImg.id)
    );
    const prevIndex = (currentIndex - 1 + flatOrdered.length) % flatOrdered.length;
    setLightboxImg(flatOrdered[prevIndex]);
  };

  return (
    <div className="w-full bg-white text-black px-3 md:px-8 pt-2 pb-4 overflow-hidden">
      {/* Mobile: same 4 lines, narrower columns, horizontally scrollable if needed */}
      <div className="flex md:hidden gap-2.5 w-full overflow-x-auto">
        {lines.map((line, i) => (
          <Column
            key={`mobile-${line.cat}`}
            images={line.images}
            direction={i % 2 === 0 ? "up" : "down"}
            speed={25}
            onOpen={setLightboxImg}
          />
        ))}
      </div>

      {/* Desktop: 4 lines, one category each */}
      <div className="hidden md:flex gap-4 w-full">
        {lines.map((line, i) => (
          <Column
            key={`desktop-${line.cat}`}
            images={line.images}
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
