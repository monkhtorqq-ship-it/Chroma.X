"use client";

export default function ExperimentalContent() {
  return (
    <section className="w-full bg-white text-black py-12 md:py-16 px-6 md:px-16 font-sans">
      <div className="max-w-[1200px] mx-auto space-y-8 md:space-y-10">
        
        {/* Толгой хэсэг: Гарчиг болон Credits */}
        <div className="space-y-3">
          <h1 className="text-xl md:text-2xl font-bold tracking-tight uppercase">
            PROJECT 01. Project Title
          </h1>
          <div className="text-xs text-neutral-400 font-mono space-y-0.5">
            <p>CREDITS:</p>
            <p>2026</p>
          </div>
        </div>

        {/* Photo Grid (Утас болон компьютер дээр зохицсон загвар) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Зүүн талын том тодорхой зураг */}
          <div className="lg:col-span-5 aspect-[3/4] bg-neutral-100 flex items-center justify-center border border-neutral-200">
            <span className="text-neutral-400 font-mono text-sm">photo</span>
          </div>

          {/* Дунд болон баруун багана */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="aspect-[4/5] bg-neutral-100 flex items-center justify-center border border-neutral-200">
              <span className="text-neutral-400 font-mono text-sm">photo</span>
            </div>
            <div className="aspect-[16/10] sm:aspect-[4/5] bg-neutral-100 flex items-center justify-center border border-neutral-200">
              <span className="text-neutral-400 font-mono text-sm">photo</span>
            </div>
            <div className="aspect-[16/10] sm:aspect-[4/5] bg-neutral-100 flex items-center justify-center border border-neutral-200">
              <span className="text-neutral-400 font-mono text-sm">photo</span>
            </div>
            <div className="aspect-[4/5] bg-neutral-100 flex items-center justify-center border border-neutral-200">
              <span className="text-neutral-400 font-mono text-sm">photo</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}