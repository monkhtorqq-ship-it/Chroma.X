"use client";

import { useEffect } from "react";

export default function Lightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return;

    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close">
        &times;
      </button>
      <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <img
          src={image.src || `https://picsum.photos/seed/${image.seed}/1400/1800?grayscale`}
          alt={image.title}
        />
        <div className="lightbox-caption">
          <span className="serif">{image.title}</span>
          <span className="lightbox-cat">{image.cat}</span>
        </div>
      </div>
    </div>
  );
}