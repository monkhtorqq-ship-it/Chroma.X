"use client";

import { styles } from "./Styles";
import Nav from "./Nav";
import Hero from "./Hero";
import Gallery from "./Gallery";
import About from "./About";
import Footer from "./Footer";

export default function Portfolio() {
  return (
    <div className="pf-root">
      <style>{styles}</style>
      <Nav />
      <Hero />
      <Gallery />
      <About />
      <Footer />
    </div>
  );
}
