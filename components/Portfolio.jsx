"use client";

import { useState } from "react";
import Header from "./Header";
import Gallery from "./Gallery";
import About from "./About";
import Footer from "./Footer";

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("gallery");

  return (
    <div className="pf-root min-h-screen bg-white text-black flex flex-col justify-between">
      {/* Header дээр одоогийн tab болон солих функцээ дамжуулна */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Сонгогдсон tab-аас хамаарч ямар компонент харагдахыг шийднэ */}
      <main className="flex-1 w-full">
        {activeTab === "gallery" && <Gallery />}
        {activeTab === "about" && <About />}
        {activeTab === "contact" && <Footer />}
      </main>
    </div>
  );
}