"use client";

import Image from "next/image";

const servicesList = [
  {
    num: "01",
    title: "CREATIVE DIRECTION",
    sub: "CONCEPT • ART DIRECTION • VISUAL DIRECTION",
  },
  {
    num: "02",
    title: "PHOTO & VIDEO",
    sub: "EDITORIAL • CAMPAIGN • COMMERCIAL",
  },
  {
    num: "03",
    title: "MOTION & 3D",
    sub: "3D VISUALS • MOTION DESIGN",
  },
  {
    num: "04",
    title: "BRANDING & VISUAL DESIGN",
    sub: "BRAND IDENTITY • GRAPHIC DESIGN • CAMPAIGN VISUALS • DIGITAL ARTWORK",
  },
  {
    num: "05",
    title: "STYLING",
    sub: "PROP & SET STYLING • EDITORIAL STYLING",
  },
  {
    num: "06",
    title: "PRODUCTION",
    sub: "",
  },
];

export default function ServicesContent() {
  return (
    <section className="w-full bg-white text-black py-16 px-6 md:px-16 font-sans">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Зүүн талын GIF харуулах хэсэг */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <div className="w-full max-w-[400px] aspect-square overflow-hidden relative border border-neutral-200">
            <Image
              src="/sogtuu cat.gif"
              alt="Services GIF"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </div>

        {/* Баруун талын Services жагсаалт */}
        <div className="lg:col-span-7 space-y-8">
          <h1 className="text-2xl font-bold tracking-widest uppercase mb-8">
            SERVICES
          </h1>

          <div className="space-y-6">
            {servicesList.map((item) => (
              <div key={item.num} className="space-y-1">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-semibold tracking-wider">
                    {item.num}
                  </span>
                  <h2 className="text-sm font-bold tracking-wider uppercase">
                    {item.title}
                  </h2>
                </div>
                {item.sub && (
                  <p className="text-[10px] text-neutral-500 tracking-widest uppercase pl-7">
                    {item.sub}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}