"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const [showProjects, setShowProjects] = useState(false);
  const [showOriginals, setShowOriginals] = useState(false);

  const isActive = (path) => pathname === path;

  // Active үед бүдгэрнэ (text-neutral-400 opacity-50), бусад үед тод (text-black)
  const getLinkClass = (path) =>
    `transition-all duration-300 ${
      isActive(path)
        ? "text-neutral-400 opacity-50 cursor-default"
        : "text-black hover:opacity-60"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white text-black px-6 pt-4 pb-3 flex justify-between items-center text-[11px] font-medium tracking-[0.15em] uppercase border-b border-neutral-100">
      <Link href="/" className="font-bold text-base tracking-widest flex items-center gap-2">
        <span>CHROMA.X</span>
      </Link>

      <nav className="hidden md:flex items-center gap-10 relative">
        <Link href="/about" className={getLinkClass("/about")}>
          ABOUT
        </Link>

        <Link href="/services" className={getLinkClass("/services")}>
          SERVICES
        </Link>

        <div
          className="relative py-2 cursor-pointer"
          onMouseEnter={() => setShowProjects(true)}
          onMouseLeave={() => setShowProjects(false)}
        >
          <span className="text-black hover:opacity-60 transition-opacity">PROJECTS ▾</span>
          {showProjects && (
            <div className="absolute top-full left-0 bg-white shadow-lg border border-neutral-100 p-4 w-52 flex flex-col gap-3 text-[10px] tracking-widest leading-relaxed">
              <span className="hover:opacity-50 text-black cursor-pointer">CAMPAIGN</span>
              <span className="hover:opacity-50 text-black cursor-pointer">EDITORIAL</span>
              <span className="hover:opacity-50 text-black cursor-pointer">COMMERCIAL</span>
              <span className="hover:opacity-50 text-black cursor-pointer">FOOD & BEVERAGE</span>
              <span className="hover:opacity-50 text-black cursor-pointer">3D & MOTION</span>
              <span className="hover:opacity-50 text-black cursor-pointer">BRANDING & VISUAL DESIGN</span>
            </div>
          )}
        </div>

        <div
          className="relative py-2 cursor-pointer"
          onMouseEnter={() => setShowOriginals(true)}
          onMouseLeave={() => setShowOriginals(false)}
        >
          <span className="text-black hover:opacity-60 transition-opacity">ORIGINALS ▾</span>
          {showOriginals && (
            <div className="absolute top-full left-0 bg-white shadow-lg border border-neutral-100 p-4 w-44 flex flex-col gap-3 text-[10px] tracking-widest leading-relaxed">
              <span className="hover:opacity-50 text-black cursor-pointer">EXPERIENCES</span>
              <span className="hover:opacity-50 text-black cursor-pointer">VOLUMES</span>
              <span className="hover:opacity-50 text-black cursor-pointer">EXPERIMENTAL</span>
            </div>
          )}
        </div>

        <Link href="/contact" className={getLinkClass("/contact")}>
          CONTACT
        </Link>
      </nav>
    </header>
  );
}