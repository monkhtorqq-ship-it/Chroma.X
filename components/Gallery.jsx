"use client";

import { useMemo, useState } from "react";
import { IMAGES } from "@/lib/images";
import Lightbox from "./Lightbox";

// Компьютер дээр 4, Гар утас дээр 2 баганаар хуваахын тулд dynamic эсвэл responsive логик ашиглана
const DESKTOP_COLUMNS = 4;
const MOBILE_COLUMNS = 2;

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
    <div className="flex-1 overflow-hidden h-[90vh] relative">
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
  const [lightboxImg, setLightboxImg] = useState(null);

  // Гар утас (2 багана) болон Компьютер (4 багана)-т зориулж зургуудыг хуваарилах
  // Tailwind-ийн hidden/block ашиглан mobile болон desktop үүдийг тус тусад нь үзүүлнэ
  
  const mobileColumns = useMemo(() => {
    const cols = Array.from({ length: MOBILE_COLUMNS }, () => []);
    if (!IMAGES.length) return cols;
    IMAGES.forEach((img, i) => {
      cols[i % MOBILE_COLUMNS].push(img);
    });
    return cols.map((col) => (col.length ? col : IMAGES));
  }, []);

  const desktopColumns = useMemo(() => {
    const cols = Array.from({ length: DESKTOP_COLUMNS }, () => []);
    if (!IMAGES.length) return cols;
    IMAGES.forEach((img, i) => {
      cols[i % DESKTOP_COLUMNS].push(img);
    });
    return cols.map((col) => (col.length ? col : IMAGES));
  }, []);

  const handleNextImage = () => {
    if (!lightboxImg) return;
    const currentIndex = IMAGES.findIndex(
      (img) => (img.seed && img.seed === lightboxImg.seed) || (img.id && img.id === lightboxImg.id)
    );
    const nextIndex = (currentIndex + 1) % IMAGES.length;
    setLightboxImg(IMAGES[nextIndex]);
  };

  const handlePrevImage = () => {
    if (!lightboxImg) return;
    const currentIndex = IMAGES.findIndex(
      (img) => (img.seed && img.seed === lightboxImg.seed) || (img.id && img.id === lightboxImg.id)
    );
    const prevIndex = (currentIndex - 1 + IMAGES.length) % IMAGES.length;
    setLightboxImg(IMAGES[prevIndex]);
  };

  return (
    <div className="w-full bg-white text-black px-2 md:px-8 pt-2 pb-4 overflow-hidden">
      
      {/* 📱 ГАР УТАС ДЭЭР (2 БАГАНА) */}
      <div className="flex md:hidden gap-3 w-full">
        {mobileColumns.map((col, i) => (
          <Column
            key={`mobile-${i}`}
            images={col}
            direction={i % 2 === 0 ? "up" : "down"}
            speed={30}
            onOpen={setLightboxImg}
          />
        ))}
      </div>

      {/* 💻 КОМПЬЮТЕР ДЭЭР (4 БАГАНА) */}
      <div className="hidden md:flex gap-4 w-full">
        {desktopColumns.map((col, i) => (
          <Column
            key={`desktop-${i}`}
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