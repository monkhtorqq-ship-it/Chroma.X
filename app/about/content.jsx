"use client";

export default function AboutContent() {
  return (
    <section className="w-full bg-white text-black py-16 px-6 md:px-16 font-sans">
      <div className="max-w-[1600px] mx-auto">
        <div className="border-b border-black pb-4 mb-12">
          <h1 className="text-[11px] tracking-[0.3em] uppercase font-bold text-neutral-400">
            AGENCY OVERVIEW
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-7 space-y-8">
            <h2 className="font-serif text-3xl md:text-5xl font-normal leading-[1.15] text-black tracking-tight">
              A global creative agency representing the world's most influential artists in photography, film, and digital culture.
            </h2>
            <div className="w-12 h-[1px] bg-black"></div>
            <p className="text-sm md:text-base text-neutral-600 font-light leading-relaxed max-w-xl">
              Founded to champion exceptional visual visionaries, Chroma.x provides full-service artist management, global commercial production, and creative strategy across luxury, fashion, and fine art sectors.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t lg:border-t-0 lg:border-l border-neutral-200 pt-8 lg:pt-0 lg:pl-12">
            <div className="space-y-3">
              <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-neutral-400 block">
                LOCATIONS
              </span>
              <ul className="text-xs text-black font-medium leading-loose">
                <li>NEW YORK</li>
                <li>LONDON</li>
                <li>PARIS</li>
                <li>ULAANBAATAR</li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-neutral-400 block">
                SERVICES
              </span>
              <ul className="text-xs text-neutral-700 font-light leading-loose">
                <li>Artist Representation</li>
                <li>Full Motion & Stills Production</li>
                <li>Art Buying & Casting</li>
                <li>Brand Strategy</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="w-full h-[450px] md:h-[600px] bg-neutral-100 relative overflow-hidden group">
          <img
            src="https://picsum.photos/seed/artpartnerstudio/1800/1000"
            alt="Studio representation"
            className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-105 transition-transform duration-1000 ease-out"
          />
        </div>
      </div>
    </section>
  );
}