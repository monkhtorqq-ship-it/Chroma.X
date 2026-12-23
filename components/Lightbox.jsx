"use client";

import { useEffect, useRef } from "react";

export default function Lightbox({ image, onClose, onNext, onPrev }) {
  const touchX = useRef(null);

  useEffect(() => {
    if (!image) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [image, onClose, onNext, onPrev]);

  if (!image) return null;

  const stop = (fn) => (e) => {
    e.stopPropagation();
    fn();
  };

  // Утсан дээр зүүн/баруун шудрах
  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) (dx < 0 ? onNext : onPrev)();
  };

  const arrow =
    "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-xl text-white transition-opacity hover:opacity-60 md:h-auto md:w-auto md:bg-transparent md:text-3xl";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black md:bg-black/90 md:backdrop-blur-md"
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button
        onClick={stop(onClose)}
        aria-label="Close"
        className="absolute right-4 top-4 z-10 text-2xl text-white transition-opacity hover:opacity-60 md:right-10 md:top-8"
      >
        ✕
      </button>

      <button
        onClick={stop(onPrev)}
        aria-label="Previous"
        className={`${arrow} left-2 md:left-10`}
      >
        ❮
      </button>

      <img
        src={image.src || `https://picsum.photos/seed/${image.seed || image.id || "chroma"}/1000/1300`}
        alt={image.cat || "Gallery image"}
        onClick={(e) => e.stopPropagation()}
        className="h-full w-full object-contain px-15 py-14 md:h-auto md:w-auto md:max-h-[85vh] md:max-w-[85vw] md:p-0"
      />

      <button
        onClick={stop(onNext)}
        aria-label="Next"
        className={`${arrow} right-2 md:right-10`}
      >
        ❯
      </button>
    </div>
  );
}