"use client";

import { useEffect } from "react";

export default function Lightbox({ image, onClose, onNext, onPrev }) {
  useEffect(() => {
    if (!image) return;

    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && onNext) onNext();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
    }

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [image, onClose, onNext, onPrev]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-between p-4 md:p-8 select-none"
      onClick={onClose}
    >
      {/* Хаах товчлуур */}
      <button
        className="absolute top-6 right-6 text-white text-3xl font-light hover:opacity-60 transition-opacity z-50 cursor-pointer"
        onClick={onClose}
        aria-label="Close"
      >
        &times;
      </button>

      {/* Өмнөх зураг руу шилжих товчлуур (Зүүн) */}
      <button
        className="text-white/70 hover:text-white text-3xl md:text-5xl p-4 transition-transform hover:-translate-x-1 cursor-pointer z-50"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous Image"
      >
        &#8249;
      </button>

      {/* Зураг ба Мэдээлэл */}
      <div
        className="max-w-4xl max-h-[85vh] flex flex-col items-center justify-center relative"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.src || `https://picsum.photos/seed/${image.seed}/1400/1800`}
          alt={image.title}
          className="max-h-[75vh] w-auto object-contain shadow-2xl transition-all duration-300"
        />
        <div className="mt-4 text-center text-white space-y-1">
          <p className="font-serif text-lg tracking-wide">{image.title}</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">
            {image.cat}
          </p>
        </div>
      </div>

      {/* Дараагийн зураг руу шилжих товчлуур (Баруун) */}
      <button
        className="text-white/70 hover:text-white text-3xl md:text-5xl p-4 transition-transform hover:translate-x-1 cursor-pointer z-50"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next Image"
      >
        &#8250;
      </button>
    </div>
  );
}