"use client";

import SmartImage from "@/components/SmartImage";

export default function VolumesContent() {
  return (
    <section className="w-full bg-white text-black py-12 md:py-16 px-6 md:px-16 font-sans min-h-[calc(100vh-80px)] flex items-center overflow-hidden">
      <div className="max-w-[1200px] mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
        {/* Зүүн тал: Visual Art */}
        <div className="md:col-span-6 flex justify-center min-w-0">
          <div className="relative w-full aspect-square max-w-[320px] md:max-w-md bg-neutral-100 overflow-hidden border border-neutral-200">
            {/* Өөрийн зургаа /public/originals/volume-01.jpg гэж хийвэл энд гарна */}
            <SmartImage src="/originals/volume-01.jpg" fallbackSeed="chroma-volume" alt="Volume 01" />
          </div>
        </div>

        {/* Баруун тал: Мэдээлэл */}
        <div className="md:col-span-6 space-y-4 text-center md:text-left min-w-0">
          <h1 className="text-xl md:text-3xl font-bold font-sans tracking-tight uppercase">VOLUME 01</h1>
          <p className="text-neutral-500 text-xs md:text-sm font-light leading-relaxed max-w-md mx-auto md:mx-0">
            Our first physical publication, documenting five years of CHROMA.X <br />
            Coming 2026
          </p>
        </div>
      </div>
    </section>
  );
}
