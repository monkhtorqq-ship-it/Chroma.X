"use client";

import { useState } from "react";

export default function ProjectsFeedContent() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Төслүүдийн жагсаалт (Голдоо шахагдаад dooshoo urasna)
  const projects = [
    {
      id: 1,
      title: "PROJECT 01 - BRANDING & VISUAL",
      year: "2026",
      category: "BRANDING",
      aspect: "aspect-[4/5]", // Гоё босоо editorial харагдана
      slides: [
        "https://picsum.photos/seed/proj1-1/1200/1500",
        "https://picsum.photos/seed/proj1-2/1200/1500",
        "https://picsum.photos/seed/proj1-3/1200/1500",
      ],
    },
    {
      id: 2,
      title: "PROJECT 02 - COMMERCIAL CAMPAIGN",
      year: "2026",
      category: "COMMERCIAL",
      aspect: "aspect-[4/5]",
      slides: [
        "https://picsum.photos/seed/proj2-1/1200/1500",
        "https://picsum.photos/seed/proj2-2/1200/1500",
      ],
    },
    {
      id: 3,
      title: "PROJECT 03 - EDITORIAL STORY",
      year: "2025",
      category: "EDITORIAL",
      aspect: "aspect-[4/5]",
      slides: [
        "https://picsum.photos/seed/proj3-1/1200/1500",
        "https://picsum.photos/seed/proj3-2/1200/1500",
        "https://picsum.photos/seed/proj3-3/1200/1500",
      ],
    },
  ];

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setCurrentSlide(0);
  };

  const nextSlide = () => {
    if (!selectedProject) return;
    setCurrentSlide((prev) => (prev === selectedProject.slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    if (!selectedProject) return;
    setCurrentSlide((prev) => (prev === 0 ? selectedProject.slides.length - 1 : prev - 1));
  };

  return (
    <section className="w-full bg-white text-black py-12 md:py-16 px-6 font-sans">
      
      {/* Дэлгэцийн голоор шахаж байрлуулах container (max-w-[800px]) */}
      <div className="max-w-[800px] mx-auto flex flex-col items-center space-y-24">
        
        {/* Хуудасны гарчиг */}
        <div className="w-full border-b border-neutral-200 pb-4 text-center">
          <h1 className="text-xs tracking-[0.3em] uppercase font-bold text-neutral-400">
            BRANDING & VISUAL DESIGN
          </h1>
        </div>

        <div className="w-full text-center space-y-4">
          <h2 className="font-druk text-2xl md:text-3xl tracking-wider uppercase leading-tight text-black">
            BRANDING & VISUAL DESIGN
          </h2>
          <div className="w-12 h-[1px] bg-black mx-auto"></div>
          <p className="text-sm md:text-base text-neutral-700 font-normal leading-relaxed max-w-lg mx-auto">
            Exploring visual narratives through high-impact commercial campaigns and creative direction.
          </p>
        </div>

        {/* Dooshoo urasdag (Vertical Stream) төслүүд */}
        {projects.map((item) => (
          <div 
            key={item.id} 
            onClick={() => handleOpenModal(item)}
            className="w-full group cursor-pointer space-y-4 text-center"
          >
            <div className={`relative w-full ${item.aspect} bg-neutral-100 border border-neutral-200 overflow-hidden`}>
              <img 
                src={item.slides[0]} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            
            <div className="space-y-1">
              <p className="text-[10px] tracking-[0.25em] uppercase text-neutral-400 font-mono">
                {item.category} / {item.year}
              </p>
              <h2 className="text-xs md:text-sm tracking-widest uppercase font-bold text-black group-hover:opacity-60 transition-opacity">
                {item.title}
              </h2>
            </div>
          </div>
        ))}

      </div>

      {/* INSTAGRAM STYLE SLIDER MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-10">
          
          {/* Хаах товч */}
          <button 
            onClick={() => setSelectedProject(null)}
            className="absolute top-6 right-6 text-white text-xl font-mono hover:opacity-60 transition-opacity z-50 p-2 cursor-pointer"
          >
            ✕
          </button>

          <div className="relative w-full max-w-4xl h-[80vh] flex flex-col items-center justify-center">
            
            {/* Слайд зураг */}
            <div className="relative w-full h-full flex items-center justify-center">
              <img 
                src={selectedProject.slides[currentSlide]} 
                alt="Project slide" 
                className="max-h-full max-w-full object-contain"
              />
            </div>

            {/* Зүүн / Баруун шилжүүлэх товчнууд */}
            {selectedProject.slides.length > 1 && (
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
              {currentSlide + 1} / {selectedProject.slides.length}
            </div>

          </div>
        </div>
      )}
    </section>
  );
}