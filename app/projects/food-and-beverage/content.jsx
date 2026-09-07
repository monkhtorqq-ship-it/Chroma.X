"use client";

export default function FoodAndBeverageContent() {
  const projects = [
    { id: 1, title: "PROJECT 01 - FOOD & BEVERAGE", year: "2026", aspect: "aspect-square" },
    { id: 2, title: "PROJECT 02 - FOOD & BEVERAGE", year: "2025", aspect: "aspect-[4/5]" },
  ];

  return (
    <section className="w-full bg-white text-black py-12 px-6 md:px-16 font-sans min-h-[calc(100vh-80px)]">
      <div className="max-w-[1200px] mx-auto space-y-8">
        <div className="border-b border-neutral-100 pb-4">
          <h1 className="text-xl md:text-2xl font-bold tracking-tight uppercase">
            PROJECTS / FOOD & BEVERAGE
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {projects.map((item) => (
            <div key={item.id} className="group cursor-pointer space-y-3">
              <div className={`relative w-full ${item.aspect} bg-neutral-100 border border-neutral-200 flex items-center justify-center`}>
                <span className="text-neutral-400 font-mono text-sm">{item.title}</span>
              </div>
              <div className="flex justify-between items-center text-xs tracking-widest font-mono">
                <span className="font-bold uppercase text-black">{item.title}</span>
                <span className="text-neutral-400">{item.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}