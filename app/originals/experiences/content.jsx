"use client";

import Image from "next/image";

export default function ExperiencesContent() {
  return (
    <section className="w-full bg-white text-black py-12 md:py-16 px-6 md:px-16 font-sans min-h-[calc(100vh-80px)] flex items-center">
      <div className="max-w-[1200px] mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
        
        {/* Зүүн тал: Poster Artwork */}
        <div className="md:col-span-6 flex justify-center">
          <div className="relative w-full aspect-[3/4] max-w-[280px] md:max-w-sm bg-neutral-100 flex items-center justify-center border border-neutral-200">
            <span className="text-lg md:text-xl font-serif italic text-neutral-400">Poster Artwork</span>
            {/* Зургаа оруулбал: <Image src="/path-to-poster.jpg" alt="Poster" fill className="object-cover" /> */}
          </div>
        </div>

        {/* Баруун тал: Мэдээлэл */}
        <div className="md:col-span-6 space-y-4 text-center md:text-left">
          <span className="text-xs font-mono uppercase font-bold tracking-widest text-black block">
            2026
          </span>
          <h1 className="text-xl md:text-3xl font-bold font-sans tracking-tight uppercase">
            EXPERIENCE 01 - ALL ABOUT CHROMA
          </h1>
          <p className="text-neutral-500 text-xs md:text-sm font-light leading-relaxed max-w-md mx-auto md:mx-0">
            An annual creative experience by CHROMA.X <br />
            Coming Soon
          </p>
        </div>

      </div>
    </section>
  );
}