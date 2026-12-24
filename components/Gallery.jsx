"use client";

import { useEffect, useMemo, useState } from "react";
import { SEED_IMAGES } from "@/lib/images";
import Lightbox from "./Lightbox";

const LINES = ["Dog", "Cat", "Butterfly", "Dota2"];
const MOBILE_GROUPS = [[0, 1], [2, 3]]; // Dog+Cat | Butterfly+Dota2
const TABLET_GROUPS = [[0], [1], [2, 3]]; // Dog | Cat | Butterfly+Dota2

const sameImage = (a, b) =>
  (a.seed && a.seed === b.seed) || (a.id && a.id === b.id);

function Frame({ img, onOpen }) {
  const [broken, setBroken] = useState(false);
  const fallback = `https://picsum.photos/seed/${img.seed || img.id || "chroma"}/700/900`;

  return (
    <div
      className="group mb-3 md:mb-4 w-full cursor-pointer overflow-hidden bg-neutral-100"
      onClick={() => onOpen(img)}
    >
      <img
        src={broken ? fallback : img.src || fallback}
        alt={img.cat || "Gallery image"}
        loading="lazy"
        onError={() => setBroken(true)}
        className="h-auto min-h-[160px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    </div>
  );
}

function Column({ images, direction, speed = 85, onOpen }) {
  const repeat = Math.max(6, Math.ceil(16 / (images.length || 1)));
  const items = Array(repeat).fill(images).flat();
  const animation = direction === "up" ? "animate-scroll-up" : "animate-scroll-down";

  return (
    <div className="relative h-[78vh] min-w-0 flex-1 overflow-hidden md:h-[80vh] xl:h-[90vh]">
      <div
        className={`gallery-track flex flex-col will-change-transform ${animation}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {items.map((img, i) => (
          <Frame key={`${img.seed || i}-${i}`} img={img} onOpen={onOpen} />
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
      .catch(() => {}); // database байхгүй бол seed зургууд үлдэнэ
  }, []);

  // Компьютер (xl+): 4 багана, багана бүр нэг category
  const lines = useMemo(
    () =>
      LINES.map((cat) => {
        const matches = images.filter(
          (img) => (img.cat || "").toLowerCase() === cat.toLowerCase()
        );
        const placeholders = Array.from({ length: 4 }, (_, n) => ({
          seed: `${cat.toLowerCase()}-ph-${n}`,
          cat,
        }));
        return matches.length ? matches : placeholders;
      }),
    [images]
  );

  // Утас (< md): 2 багана
  const mobileLines = useMemo(
    () => MOBILE_GROUPS.map((group) => group.flatMap((i) => lines[i])),
    [lines]
  );

  // Tablet (md - xl): 3 багана
  const tabletLines = useMemo(
    () => TABLET_GROUPS.map((group) => group.flatMap((i) => lines[i])),
    [lines]
  );

  const flat = useMemo(() => lines.flat(), [lines]);

  const step = (dir) => {
    if (!lightboxImg) return;
    const i = flat.findIndex((img) => sameImage(img, lightboxImg));
    setLightboxImg(flat[(i + dir + flat.length) % flat.length]);
  };

  return (
    <div className="w-full overflow-hidden bg-white px-3 pb-4 pt-2 text-black md:px-8">
      {/* Утас: 2 багана */}
      <div className="flex w-full gap-2.5 md:hidden">
        {mobileLines.map((imgs, i) => (
          <Column
            key={`m-${i}`}
            images={imgs}
            direction={i % 2 === 0 ? "up" : "down"}
            speed={160}
            onOpen={setLightboxImg}
          />
        ))}
      </div>

      {/* Tablet: 3 багана */}
      <div className="hidden w-full gap-3.5 md:flex xl:hidden">
        {tabletLines.map((imgs, i) => (
          <Column
            key={`t-${i}`}
            images={imgs}
            direction={i % 2 === 0 ? "up" : "down"}
            speed={120}
            onOpen={setLightboxImg}
          />
        ))}
      </div>

      {/* Компьютер: 4 багана */}
      <div className="hidden w-full gap-4 xl:flex">
        {lines.map((imgs, i) => (
          <Column
            key={`d-${LINES[i]}`}
            images={imgs}
            direction={i % 2 === 0 ? "up" : "down"}
            onOpen={setLightboxImg}
          />
        ))}
      </div>

      <Lightbox
        image={lightboxImg}
        onClose={() => setLightboxImg(null)}
        onNext={() => step(1)}
        onPrev={() => step(-1)}
      />
    </div>
  );
}