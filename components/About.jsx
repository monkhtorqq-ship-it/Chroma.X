"use client";

export default function About() {
  return (
    <div className="w-full bg-white text-black py-12 px-6 md:px-16 font-sans">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Топ гарчиг */}
        <div className="border-b border-black pb-4 mb-12">
          <h1 className="text-[11px] tracking-[0.3em] uppercase font-bold text-neutral-400">
            AGENCY OVERVIEW
          </h1>
        </div>

        {/* Үндсэн сетк */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Зүүн тал: Том уриа бичиг */}
          <div className="lg:col-span-7 space-y-8">
            <h2 className="font-serif text-3xl md:text-5xl font-normal leading-[1.15] text-black tracking-tight">
              A global creative agency representing the world's most influential artists in photography, film, and digital culture.
            </h2>
            <div className="w-12 h-[1px] bg-black"></div>
            <p className="text-sm md:text-base text-neutral-600 font-light leading-relaxed max-w-xl">
              Founded to champion exceptional visual visionaries, Chroma.x provides full-service artist management, global commercial production, and creative strategy across luxury, fashion, and fine art sectors.
            </p>
          </div>

          {/* Баруун тал: Мэдээллийн хэсгүүд */}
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

            <div className="sm:col-span-2 space-y-2 pt-4 border-t border-neutral-100">
              <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-neutral-400 block">
                COMMITTED TO SUSTAINABILITY
              </span>
              <p className="text-xs text-neutral-500 font-light leading-relaxed">
                As part of Earth Partner, 1% of all production budgets go directly toward certified climate restoration projects globally.
              </p>
            </div>

          </div>
        </div>

        {/* Доод талын Art Partner хэв маягийн Studio Banner */}
        <div className="w-full h-[450px] md:h-[600px] bg-neutral-100 relative overflow-hidden group">
          <img
            src="https://picsum.photos/seed/artpartnerstudio/1800/1000"
            alt="Studio representation"
            className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-102 transition-transform duration-1000 ease-out"
          />
          <div className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-md text-white text-[10px] tracking-[0.2em] uppercase px-4 py-2">
            STUDIO CHROMA.X — 2026
          </div>
        </div>

      </div>
    </div>
  );
}