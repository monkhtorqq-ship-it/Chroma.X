"use client";

import { useEffect, useState } from "react";
import { SEED_CONTENT } from "@/lib/content";

export default function AboutContent() {
  const [about, setAbout] = useState(SEED_CONTENT.about);

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((data) => {
        if (data && data.about) setAbout(data.about);
      })
      .catch(() => {});
  }, []);

  const paragraphs = Array.isArray(about.text) ? about.text : [about.text].filter(Boolean);

  return (
    <section className="w-full bg-white text-black py-12 md:py-16 px-6 font-alte">
      {/* Campaign хуудастай адил: голд нь шахсан 800px container */}
      <div className="max-w-[800px] mx-auto flex flex-col items-center space-y-12 md:space-y-16">
        {/* Хуудасны гарчиг */}
        <div className="w-full border-b border-neutral-200 pb-4 text-center">
          <h1 className="text-[11px] tracking-[0.3em] uppercase font-bold text-neutral-400 font-alte">
            ABOUT
          </h1>
        </div>

        {/* Гол гарчиг болон тайлбар */}
        <div className="w-full text-center space-y-4 md:space-y-5">
          <h2 className="font-druk text-2xl md:text-3xl tracking-wider uppercase leading-tight text-black">
            ABOUT CHROMA.X
          </h2>
          <div className="w-12 h-[1px] bg-black mx-auto"></div>

          {about.tagline && (
            <p className="text-sm md:text-base font-bold text-black max-w-lg mx-auto">{about.tagline}</p>
          )}

          {paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-sm md:text-base text-neutral-700 font-normal leading-relaxed max-w-lg mx-auto"
            >
              {p}
            </p>
          ))}
        </div>

        {/* Доод талын зураг */}
        {about.image && (
          <div className="w-full aspect-[4/5] md:aspect-[4/3] bg-neutral-100 relative overflow-hidden group border border-neutral-200">
            <img
              src={about.image}
              alt="Studio representation"
              className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 group-hover:scale-105 transition-transform duration-1000 ease-out"
            />
          </div>
        )}
      </div>
    </section>
  );
}
