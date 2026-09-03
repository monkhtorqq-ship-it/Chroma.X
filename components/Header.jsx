"use client";

export default function Header({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "artists", label: "ARTISTS" },
    { id: "about", label: "ABOUT" },
    { id: "archive", label: "ARCHIVE" },
    { id: "earth", label: "EARTH PARTNER" },
    { id: "contact", label: "CONTACT" },
  ];

  return (
    <header className="w-full px-6 md:px-12 py-6 flex items-center justify-between border-b border-neutral-100 sticky top-0 bg-white z-50">
      <button 
        onClick={() => setActiveTab("gallery")} 
        className="font-serif text-2xl cursor-pointer"
      >
        chroma.x
      </button>

      <nav className="flex gap-6 text-[11px] tracking-[0.2em] uppercase text-neutral-500">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`cursor-pointer ${
              activeTab === tab.id ? "text-black font-bold border-b border-black" : "hover:text-black"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </header>
  );
}