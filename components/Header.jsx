"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname() || "";
  const [showProjects, setShowProjects] = useState(false);
  const [showOriginals, setShowOriginals] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getLinkClass = (path) =>
    `transition-all duration-300 ${
      pathname === path
        ? "text-neutral-400 opacity-50 cursor-default"
        : "text-black hover:opacity-60"
    }`;

  const isProjectsActive = pathname.startsWith("/projects");
  const isOriginalsActive = pathname.startsWith("/originals");

  return (
    <header className="sticky top-0 z-50 w-full bg-white text-black px-8 md:px-16 py-5 md:py-6 flex justify-between items-center font-din text-xs md:text-sm tracking-[0.2em] uppercase border-b border-neutral-100">
      <Link href="/" className="font-copperplate font-bold text-xl md:text-2xl tracking-widest text-black">
        CHROMA.X
      </Link>

      {/* ДЭЛГЭЦЭНД ЗОРИУЛСАН ЦЭС (PC) */}
      <nav className="hidden md:flex items-center gap-12 relative">
        <Link href="/about" className={getLinkClass("/about")}>
          ABOUT
        </Link>

        <Link href="/services" className={getLinkClass("/services")}>
          SERVICES
        </Link>

        {/* PROJECTS */}
        <div
          className="relative py-2 cursor-pointer"
          onMouseEnter={() => setShowProjects(true)}
          onMouseLeave={() => setShowProjects(false)}
        >
          <span
            className={
              isProjectsActive
                ? "text-neutral-400 opacity-50"
                : "text-black hover:opacity-60"
            }
          >
            PROJECTS ▾
          </span>

          {showProjects && (
            <div className="absolute top-full left-0 bg-white shadow-lg border border-neutral-100 p-5 w-64 flex flex-col gap-3.5 text-xs tracking-widest leading-relaxed z-50 font-din">
              <Link
                href="/projects/campaign"
                onClick={() => setShowProjects(false)}
                className={getLinkClass("/projects/campaign")}
              >
                CAMPAIGN
              </Link>
              <Link
                href="/projects/editorial"
                onClick={() => setShowProjects(false)}
                className={getLinkClass("/projects/editorial")}
              >
                EDITORIAL
              </Link>
              <Link
                href="/projects/commercial"
                onClick={() => setShowProjects(false)}
                className={getLinkClass("/projects/commercial")}
              >
                COMMERCIAL
              </Link>
              <Link
                href="/projects/food-and-beverage"
                onClick={() => setShowProjects(false)}
                className={getLinkClass("/projects/food-and-beverage")}
              >
                FOOD & BEVERAGE
              </Link>
              <Link
                href="/projects/motion"
                onClick={() => setShowProjects(false)}
                className={getLinkClass("/projects/motion")}
              >
                3D & MOTION
              </Link>
              <Link
                href="/projects/branding"
                onClick={() => setShowProjects(false)}
                className={getLinkClass("/projects/branding")}
              >
                BRANDING & VISUAL DESIGN
              </Link>
            </div>
          )}
        </div>

        {/* ORIGINALS */}
        <div
          className="relative py-2 cursor-pointer"
          onMouseEnter={() => setShowOriginals(true)}
          onMouseLeave={() => setShowOriginals(false)}
        >
          <span
            className={
              isOriginalsActive
                ? "text-neutral-400 opacity-50"
                : "text-black hover:opacity-60"
            }
          >
            Chroma.x originals ▾
          </span>

          {showOriginals && (
            <div className="absolute top-full left-0 bg-white shadow-lg border border-neutral-100 p-5 w-52 flex flex-col gap-3.5 text-xs tracking-widest leading-relaxed z-50 font-din">
              <Link
                href="/originals/experiences"
                onClick={() => setShowOriginals(false)}
                className={getLinkClass("/originals/experiences")}
              >
                EXPERIENCES
              </Link>
              <Link
                href="/originals/volumes"
                onClick={() => setShowOriginals(false)}
                className={getLinkClass("/originals/volumes")}
              >
                VOLUMES
              </Link>
              <Link
                href="/originals/experimental"
                onClick={() => setShowOriginals(false)}
                className={getLinkClass("/originals/experimental")}
              >
                EXPERIMENTAL
              </Link>
            </div>
          )}
        </div>

        <Link href="/contact" className={getLinkClass("/contact")}>
          CONTACT
        </Link>
      </nav>

      {/* ГАР УТАСНЫ ТОВЧ (BURGER BUTTON) */}
      <button 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden text-xl focus:outline-none cursor-pointer"
      >
        {mobileMenuOpen ? "✕" : "☰"}
      </button>

      {/* ГАР УТАС ДЭЭР ДАРЖ НЭЭХ ЦЭС */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-neutral-200 shadow-xl px-8 py-8 flex flex-col gap-5 md:hidden z-50 text-xs">
          <Link href="/about" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/about")}>ABOUT</Link>
          <Link href="/services" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/services")}>SERVICES</Link>
          
          <div className="font-bold text-neutral-400 pt-2 tracking-widest">PROJECTS</div>
          <div className="pl-4 flex flex-col gap-3.5">
            <Link href="/projects/campaign" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/projects/campaign")}>CAMPAIGN</Link>
            <Link href="/projects/editorial" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/projects/editorial")}>EDITORIAL</Link>
            <Link href="/projects/commercial" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/projects/commercial")}>COMMERCIAL</Link>
            <Link href="/projects/food-and-beverage" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/projects/food-and-beverage")}>FOOD & BEVERAGE</Link>
            <Link href="/projects/motion" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/projects/motion")}>3D & MOTION</Link>
            <Link href="/projects/branding" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/projects/branding")}>BRANDING & VISUAL DESIGN</Link>
          </div>

          <div className="font-bold text-neutral-400 pt-2 tracking-widest">CHROMA ORIGINALS</div>
          <div className="pl-4 flex flex-col gap-3.5">
            <Link href="/originals/experiences" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/originals/experiences")}>EXPERIENCES</Link>
            <Link href="/originals/volumes" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/originals/volumes")}>VOLUMES</Link>
            <Link href="/originals/experimental" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/originals/experimental")}>EXPERIMENTAL</Link>
          </div>

          <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/contact") + " pt-2"}>CONTACT</Link>
        </div>
      )}
    </header>
  );
}