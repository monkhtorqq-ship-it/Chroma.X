"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";


// Desktop дээр scroll хийгдэхгүй хуудсууд. Жишээ нь: ["/", "/about", "/contact"]
const NO_SCROLL_PAGES = ["/"];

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

  // Desktop дээр хуудасны scroll-ийг түгжинэ
  useEffect(() => {
    if (!NO_SCROLL_PAGES.includes(pathname)) return;

    const mq = window.matchMedia("(min-width: 1100px) and (pointer: fine)");
    const html = document.documentElement;
    const body = document.body;

    const apply = () => {
      const value = mq.matches ? "hidden" : "";
      html.style.overflow = value;
      body.style.overflow = value;
    };

    apply();
    mq.addEventListener("change", apply);
    return () => {
      mq.removeEventListener("change", apply);
      html.style.overflow = "";
      body.style.overflow = "";
    };
  }, [pathname]);

  const getLinkClass = (path) =>
    `transition-all duration-300 ${pathname === path
      ? "text-neutral-400 opacity-50 cursor-default"
      : "text-black hover:opacity-60"
    }`;

  const isProjectsActive = pathname.startsWith("/projects");
  const isOriginalsActive = pathname.startsWith("/originals");

  function toggleMenu(name) {
    setOpenMenu((prev) => (prev === name ? null : name));
  }

  return (
    <>
      {/* fixed header-ийн доор контент орохоос сэргийлсэн зай (зөвхөн desktop) */}
      <div
        aria-hidden="true"
        className="hidden [@media(pointer:fine)]:block h-[95px] md:h-[111px]"
      />

      {/* Утас, tablet: sticky | Desktop: fixed */}
      <header className="sticky [@media(pointer:fine)]:fixed top-0 left-0 z-50 w-full bg-white pl-5 pr-10 md:pr-9 xl:pr-8 max-md:pl-2 max-md:pr-4 py-0 flex justify-between items-center font-druk text-xs xl:text-sm tracking-[0.15em] xl:tracking-[0.2em] uppercase border-b border-neutral-100">
        <div className="flex items-center gap-3 shrink-0">
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/images/icon.webp"
              alt="icon2.webp"
              className="block h-16 md:h-20 w-auto max-w-none shrink-0 ml-1 mt-4 mb-1 md:mt-6 md:mb-[10px]"
            />
          </Link>

          <Link href="/">
            <h1 className="chroma-brand-font font-bold text-xs xl:text-sm tracking-[0.18em] xl:tracking-[0.22em] text-black leading-none translate-y-[10px] md:translate-y-[13px]">
              CHROMA.X
            </h1>
          </Link>
        </div>



        {/* ДЭЛГЭЦЭНД ЗОРИУЛСАН ЦЭС: зөвхөн хулгана/trackpad-тай, өргөн 1100px ба түүнээс дээш */}
        <nav className="hidden pr-1 [@media(min-width:1100px)_and_(pointer:fine)]:flex items-center gap-10 relative translate-y-[13px] font-alte font-bold text-xs xl:text-sm tracking-[0.16em]">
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
              className={`select-none cursor-pointer bg-transparent border-0 p-0 font-inherit ${isProjectsActive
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
              className={`select-none cursor-pointer bg-transparent border-0 p-0 font-inherit ${isOriginalsActive
                ? "text-neutral-400 opacity-50"
                : "text-black hover:opacity-60"
                }`}
            >
              CHROMA.X ORIGINALS ▾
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

        {/* БҮРГЭР ТОВЧ (2 зураастай, дарахад X болно): утас, tablet + zoom 110%-иас дээш */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Цэс хаах" : "Цэс нээх"}
          aria-expanded={mobileMenuOpen}
          className="[@media(min-width:1100px)_and_(pointer:fine)]:hidden relative w-7 h-10 bg-transparent border-0 p-0 cursor-pointer shrink-0 translate-y-2 md:translate-y-0"
        >
          <span
            className={`absolute left-0 top-1/2 block w-full h-[2px] bg-black transition-transform duration-300 ${mobileMenuOpen ? "translate-y-0 rotate-45" : "-translate-y-[7px]"
              }`}
          />
          <span
            className={`absolute left-0 top-1/2 block w-full h-[2px] -mt-px bg-black transition-opacity duration-200 ${mobileMenuOpen ? "opacity-0" : "opacity-100"
              }`}
          />
          <span
            className={`absolute left-0 top-1/2 block w-full h-[2px] bg-black transition-transform duration-300 ${mobileMenuOpen ? "translate-y-0 -rotate-45" : "translate-y-[5px]"
              }`}
          />
        </button>

        {/* БҮРГЭР ТОВЧООР НЭЭГДЭХ ЦЭС */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-b border-neutral-200 shadow-xl px-8 py-8 flex flex-col gap-5 [@media(min-width:1100px)_and_(pointer:fine)]:hidden z-50 text-xs max-h-[calc(100vh-95px)] md:max-h-[calc(100vh-111px)] overflow-y-auto">
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/about")}>
              ABOUT
            </Link>
            <Link href="/services" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/services")}>
              SERVICES
            </Link>

            <div className="font-bold text-neutral-400 pt-2 tracking-widest">PROJECTS</div>
            <div className="pl-4 flex flex-col gap-3.5">
              <Link href="/projects/campaign" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/projects/campaign")}>
                CAMPAIGN
              </Link>
              <Link href="/projects/editorial" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/projects/editorial")}>
                EDITORIAL
              </Link>
              <Link href="/projects/commercial" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/projects/commercial")}>
                COMMERCIAL
              </Link>
              <Link href="/projects/food-and-beverage" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/projects/food-and-beverage")}>
                FOOD & BEVERAGE
              </Link>
              <Link href="/projects/motion" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/projects/motion")}>
                3D & MOTION
              </Link>
              <Link href="/projects/branding" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/projects/branding")}>
                BRANDING & VISUAL DESIGN
              </Link>
            </div>

            <div className="font-bold text-neutral-400 pt-2 tracking-widest">CHROMA ORIGINALS</div>
            <div className="pl-4 flex flex-col gap-3.5">
              <Link href="/originals/experiences" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/originals/experiences")}>
                EXPERIENCES
              </Link>
              <Link href="/originals/volumes" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/originals/volumes")}>
                VOLUMES
              </Link>
              <Link href="/originals/experimental" onClick={() => setMobileMenuOpen(false)} className={getLinkClass("/originals/experimental")}>
                EXPERIMENTAL
              </Link>
            </div>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={getLinkClass("/contact") + " pt-2"}
            >
              CONTACT
            </Link>
          </div>
        )}
      </header>
    </>
  );
}