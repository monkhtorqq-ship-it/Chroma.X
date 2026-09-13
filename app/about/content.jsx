"use client";

export default function AboutContent() {
  return (
    <section className="w-full bg-white text-black py-10 md:py-16 px-4 md:px-16 font-alte">
      <div className="max-w-[1600px] mx-auto">
        <div className="border-b border-black pb-4 mb-8 md:mb-12">
          <h1 className="text-[11px] tracking-[0.3em] uppercase font-bold text-neutral-400 font-alte">
            AGENCY OVERVIEW
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 mb-16 md:mb-20">
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            <h2 className="font-druk text-2xl md:text-4xl tracking-wider uppercase leading-tight text-black">
              ABOUT CHROMA.X
            </h2>
            <div className="w-12 h-[1px] bg-black"></div>
            <p>
              hi llruda ene bol internet 
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t lg:border-t-0 lg:border-l border-neutral-200 pt-8 lg:pt-0 lg:pl-12 font-alte">
            <div className="space-y-4 text-sm md:text-base text-neutral-800 font-normal leading-relaxed max-w-xl font-alte sm:col-span-2">
              <p className="font-bold text-black">
                We color outside the lines.
              </p>
              <p>
                CHROMA.X is an independent creative studio based in Mongolia, bringing ideas to life through creative direction, visual storytelling and production.
              </p>
              <p>
                We work across different disciplines, combining perspectives, mediums and unexpected ideas to create work with a distinct point of view.
              </p>
            </div>
          </div>
        </div>

        <div className="w-full h-[320px] md:h-[600px] bg-neutral-100 relative overflow-hidden group">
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