"use client";

import SmartImage from "@/components/SmartImage";

// Өөрийн зургуудаа /public/originals/exp-1.jpg ... exp-5.jpg гэж хийнэ
const PHOTOS = [
  { src: "/originals/exp-2.jpg", seed: "exp-2" },
  { src: "/originals/exp-3.jpg", seed: "exp-3" },
  { src: "/originals/exp-4.jpg", seed: "exp-4" },
  { src: "/originals/exp-5.jpg", seed: "exp-5" },
];

export default function ExperimentalContent() {
  return (
    <section className="w-full bg-white text-black py-12 md:py-16 px-6 md:px-16 font-sans overflow-hidden">
      <div className="max-w-[1200px] mx-auto space-y-8 md:space-y-10">
        {/* Толгой хэсэг */}
        <div className="space-y-3">
          <h1 className="text-xl md:text-2xl font-bold tracking-tight uppercase">PROJECT 01. Project Title</h1>
          <div className="text-xs text-neutral-400 font-mono space-y-0.5">
            <p>CREDITS:</p>
            <p>2026</p>
          </div>
        </div>

        {/* Photo grid: зүүн том зураг баруун 2x2-ийн өндөртэй тэнцэнэ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 lg:items-stretch">
          {/* Зүүн том зураг */}
          <div className="lg:col-span-5 min-w-0 relative w-full aspect-[3/4] lg:aspect-auto lg:min-h-full bg-neutral-100 overflow-hidden border border-neutral-200">
            <SmartImage src="/originals/exp-1.jpg" fallbackSeed="exp-1" alt="Project photo 1" />
          </div>

          {/* Баруун 2x2 */}
          <div className="lg:col-span-7 min-w-0 grid grid-cols-2 gap-4 md:gap-6">
            {PHOTOS.map((p, i) => (
              <div
                key={p.seed}
                className="relative w-full aspect-[4/5] bg-neutral-100 overflow-hidden border border-neutral-200"
              >
                <SmartImage src={p.src} fallbackSeed={p.seed} alt={`Project photo ${i + 2}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}