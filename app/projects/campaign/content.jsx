"use client";

import { useState } from "react";

export default function CampaignContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Слайдаар харагдах зургуудын жагсаалт
  const slides = [
    "https://picsum.photos/seed/campaign1/1200/1500",
    "https://picsum.photos/seed/campaign2/1200/1500",
    "https://picsum.photos/seed/campaign3/1200/1500",
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <section className="w-full bg-white text-black py-16 px-6 font-alte">
      {/* Дэлгэцийн голоор шахаж байрлуулах container (max-w-[800px]) */}
      <div className="max-w-[800px] mx-auto flex flex-col items-center space-y-16">
        
        {/* Хуудасны гарчиг */}
        <div className="w-full border-b border-neutral-200 pb-4 text-center">
          <h1 className="text-[11px] tracking-[0.3em] uppercase font-bold text-neutral-400 font-alte">
            CAMPAIGN 
          </h1>
        </div>

        {/* Гол гарчиг болон тайлбар */}
        <div className="w-full text-center space-y-4">
          <h2 className="font-druk text-2xl md:text-3xl tracking-wider uppercase leading-tight text-black">
            CHROMA.X CAMPAIGN
          </h2>
          <div className="w-12 h-[1px] bg-black mx-auto"></div>
          <p className="text-sm md:text-base text-neutral-700 font-normal leading-relaxed max-w-lg mx-auto">
            Exploring visual narratives through high-impact commercial campaigns and creative direction.
          </p>
        </div>

        {/* Доод талын зураг (Дархад modal slide нээгдэнэ) */}
        <div 
          onClick={() => { setIsModalOpen(true); setCurrentSlide(0); }}
          className="w-full aspect-[4/5] bg-neutral-100 relative overflow-hidden group cursor-pointer border border-neutral-200"
        >
          <img
            src={slides[0]}
            alt="Campaign representation"
            className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-105 transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="text-white font-mono text-xs tracking-widest bg-black/60 px-4 py-2 uppercase">
              View Gallery
            </span>
          </div>
        </div>

      </div>

      {/* INSTAGRAM STYLE SLIDER MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-10">
          
          {/* Хаах товч */}
          <button 
            onClick={() => setIsModalOpen(false)}
            className="absolute top-6 right-6 text-white text-xl font-mono hover:opacity-60 transition-opacity z-50 p-2 cursor-pointer"
          >
            ✕
          </button>

          <div className="relative w-full max-w-4xl h-[80vh] flex flex-col items-center justify-center">
            
            {/* Слайд зураг */}
            <div className="relative w-full h-full flex items-center justify-center">
              <img 
                src={slides[currentSlide]} 
                alt="Campaign slide" 
                className="max-h-full max-w-full object-contain grayscale contrast-115"
              />
            </div>

            {/* Зүүн / Баруун шилжүүлэх товчнууд */}
            {slides.length > 1 && (
              <>
                <button 
                  onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                  className="absolute left-2 md:-left-12 top-1/2 -translate-y-1/2 text-white text-3xl p-3 hover:opacity-60 transition-opacity cursor-pointer"
                >
                  ‹
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                  className="absolute right-2 md:-right-12 top-1/2 -translate-y-1/2 text-white text-3xl p-3 hover:opacity-60 transition-opacity cursor-pointer"
                >
                  ›
                </button>
              </>
            )}

            {/* Доод талын тоолуур */}
            <div className="absolute bottom-[-30px] text-white font-mono text-xs tracking-widest">
              {currentSlide + 1} / {slides.length}
            </div>

          </div>
        </div>
      )}
    </section>
  );
}