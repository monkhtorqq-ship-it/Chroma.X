"use client";

import { useEffect, useMemo, useState } from "react";
import { SEED_IMAGES } from "@/lib/images";
import Lightbox from "./Lightbox";

const LINE_ORDER = ["Dog", "Cat", "Butterfly", "Dota2"];

function Frame({ img, onOpen }) {
  return (
    <div
      className="group cursor-pointer relative mb-4 overflow-hidden w-full"
      onClick={() => onOpen(img)}
    >
      <div className="relative w-full h-[320px] md:h-[400px] overflow-hidden bg-neutral-100">
        <img
          src={img.src || `https://picsum.photos/seed/${img.seed}/700/900`}
          alt={img.title || "Gallery image"}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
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
    <div className="flex-1 overflow-hidden h-full relative">
      <div
        className={`gallery-track flex flex-col will-change-transform ${animationClass}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {multipliedImages.map((img, i) => (
          <Frame img={img} onOpen={onOpen} key={`${img.seed || img.id || i}-${i}`} />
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
        if (Array.isArray(data) && data.length > 0) {
          const sortedData = data.sort((a, b) => (a.id > b.id ? 1 : -1));
          setImages(sortedData);
        }
      })
      .catch(() => {
        /* fallback to seed images */
      });
  }, []);

  const lines = useMemo(() => {
    return LINE_ORDER.map((cat) => {
      const matches = images.filter(
        (img) => (img.cat || "").toLowerCase() === cat.toLowerCase()
      );
      return { cat, images: matches.length ? matches : images.slice(0, 4) };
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
    /* p-4 гэж өгвөл баруун, зүүн, доод, дээд бүх талаасаа яг ижилхэн зай авна */
    <div className="w-full h-[calc(100vh-85px)] bg-white text-black p-3 overflow-hidden flex flex-col">
      {/* Mobile view */}
      <div className="flex md:hidden gap-4 w-full h-full">
        {lines.slice(0, 2).map((line, i) => (
          <Column
            key={`mobile-${line.cat}`}
            images={line.images}
            direction={i % 2 === 0 ? "up" : "down"}
            speed={85}
            onOpen={setLightboxImg}
          />
        ))}
      </div>

      {/* Desktop view */}
      <div className="hidden md:flex gap-4 w-full h-full">
        {lines.map((line, i) => (
          <Column
            key={`desktop-${line.cat}`}
            images={line.images}
            direction={i % 2 === 0 ? "up" : "down"}
            speed={85}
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