"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname() || "";
  const [openMenu, setOpenMenu] = useState(null); // "projects" | "originals" | null
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const projectsRef = useRef(null);
  const originalsRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (
        projectsRef.current &&
        !projectsRef.current.contains(e.target) &&
        originalsRef.current &&
        !originalsRef.current.contains(e.target)
      ) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, []);

  const getLinkClass = (path) =>
    `transition-all duration-300 ${
      pathname === path
        ? "text-neutral-400 opacity-50 cursor-default"
        : "text-black hover:opacity-60"
    }`;

  const isProjectsActive = pathname.startsWith("/projects");
  const isOriginalsActive = pathname.startsWith("/originals");

  function toggleMenu(name) {
    setOpenMenu((prev) => (prev === name ? null : name));
  }

  return (
    <header className="sticky top-z-50 w-full bg-white text-black px-6 md:px-10 xl:px-16 py-5 md:py-6 flex justify-between items-center font-din text-xs xl:text-sm tracking-[0.15em] xl:tracking-[0.2em] uppercase border-b border-neutral-100">
      <Link href="/" className="font-copperplate font-bold text-lg md:text-xl xl:text-2xl tracking-widest text-black shrink-0">
        CHROMA.X
      </Link>

      {/* ДЭЛГЭЦЭНД ЗОРИУЛСАН ЦЭС: зөвхөн хулгана/trackpad-тай, өргөн 1100px ба түүнээс дээш */}
      <nav className="hidden [@media(min-width:1100px)_and_(pointer:fine)]:flex items-center gap-10 relative">
        <Link href="/about" className={getLinkClass("/about")}>
          ABOUT
        </Link>

        <Link href="/services" className={getLinkClass("/services")}>
          SERVICES
        </Link>

        {/* PROJECTS */}
        <div className="relative py-2" ref={projectsRef}>
          <button
            type="button"
            onClick={() => toggleMenu("projects")}
            className={`select-none cursor-pointer bg-transparent border-0 p-0 font-inherit ${
              isProjectsActive
                ? "text-neutral-400 opacity-50"
                : "text-black hover:opacity-60"
            }`}
          >
            PROJECTS ▾
          </button>

          {openMenu === "projects" && (
            <div className="absolute top-full left-0 bg-white shadow-lg border border-neutral-100 p-5 w-64 flex flex-col gap-3.5 text-xs tracking-widest leading-relaxed z-50 font-din">
              <Link
                href="/projects/campaign"
                onClick={() => setOpenMenu(null)}
                className={getLinkClass("/projects/campaign")}
              >
                CAMPAIGN
              </Link>
              <Link
                href="/projects/editorial"
                onClick={() => setOpenMenu(null)}
                className={getLinkClass("/projects/editorial")}
              >
                EDITORIAL
              </Link>
              <Link
                href="/projects/commercial"
                onClick={() => setOpenMenu(null)}
                className={getLinkClass("/projects/commercial")}
              >
                COMMERCIAL
              </Link>
              <Link
                href="/projects/food-and-beverage"
                onClick={() => setOpenMenu(null)}
                className={getLinkClass("/projects/food-and-beverage")}
              >
                FOOD & BEVERAGE
              </Link>
              <Link
                href="/projects/motion"
                onClick={() => setOpenMenu(null)}
                className={getLinkClass("/projects/motion")}
              >
                3D & MOTION
              </Link>
              <Link
                href="/projects/branding"
                onClick={() => setOpenMenu(null)}
                className={getLinkClass("/projects/branding")}
              >
                BRANDING & VISUAL DESIGN
              </Link>
            </div>
          )}
        </div>

        {/* ORIGINALS */}
        <div className="relative py-2" ref={originalsRef}>
          <button
            type="button"
            onClick={() => toggleMenu("originals")}
            className={`select-none cursor-pointer bg-transparent border-0 p-0 font-inherit ${
              isOriginalsActive
                ? "text-neutral-400 opacity-50"
                : "text-black hover:opacity-60"
            }`}
          >
            Chroma.x originals ▾
          </button>

          {openMenu === "originals" && (
            <div className="absolute top-full left-0 bg-white shadow-lg border border-neutral-100 p-5 w-52 flex flex-col gap-3.5 text-xs tracking-widest leading-relaxed z-50 font-din">
              <Link
                href="/originals/experiences"
                onClick={() => setOpenMenu(null)}
                className={getLinkClass("/originals/experiences")}
              >
                EXPERIENCES
              </Link>
              <Link
                href="/originals/volumes"
                onClick={() => setOpenMenu(null)}
                className={getLinkClass("/originals/volumes")}
              >
                VOLUMES
              </Link>
              <Link
                href="/originals/experimental"
                onClick={() => setOpenMenu(null)}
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

      {/* БҮРГЭР ТОВЧ: утас, tablet (хуруугаар хүрдэг бүх төхөөрөмж) + zoom 110%-иас дээш */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="[@media(min-width:1100px)_and_(pointer:fine)]:hidden text-xl focus:outline-none cursor-pointer shrink-0"
      >
        {mobileMenuOpen ? "✕" : "☰"}
      </button>

      {/* БҮРГЭР ТОВЧООР НЭЭГДЭХ ЦЭС */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-neutral-200 shadow-xl px-8 py-8 flex flex-col gap-5 [@media(min-width:1100px)_and_(pointer:fine)]:hidden z-50 text-xs max-h-[calc(100vh-80px)] overflow-y-auto">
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