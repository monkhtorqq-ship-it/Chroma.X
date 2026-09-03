"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  const [activeTab, setActiveTab] = useState("gallery");

  return (
    <main className="min-h-screen bg-white text-black flex flex-col justify-between">
      {/* 1. Ганцхан Header энд байна */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* 2. Солигдох контентууд */}
      <section className="flex-1 w-full">
        {activeTab === "gallery" && <Gallery />}
        {activeTab === "about" && <About />}
        {activeTab === "contact" && <Footer />}

        {activeTab !== "gallery" && activeTab !== "about" && activeTab !== "contact" && (
          <div className="p-16 text-center text-xs uppercase tracking-widest text-neutral-400">
            {activeTab} content coming soon...
          </div>
        )}
      </section>
    </main>
  );
}