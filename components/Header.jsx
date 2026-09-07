"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname() || "";
  const [showProjects, setShowProjects] = useState(false);
  const [showOriginals, setShowOriginals] = useState(false);

  // JavaScript (.jsx) дээр параметр хэвшлийг заахгүй
  const getLinkClass = (path) =>
    `transition-all duration-300 ${pathname === path
      ? "text-neutral-400 opacity-50 cursor-default"
      : "text-black hover:opacity-60"
    }`;

  const isProjectsActive = pathname.startsWith("/projects");
  const isOriginalsActive = pathname.startsWith("/originals");

  return (
    <header className="sticky top-0 z-50 w-full bg-white text-black px-6 pt-4 pb-3 flex justify-between items-center font-din text-xs tracking-[0.2em] uppercase border-b border-neutral-100">
      <Link href="/" className="font-copperplate font-bold text-lg md:text-xl tracking-widest text-black">
        CHROMA.X
      </Link>
      <nav className="hidden md:flex items-center gap-10 relative">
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
            <div className="absolute top-full left-0 bg-white shadow-lg border border-neutral-100 p-4 w-60 flex flex-col gap-3 text-[11px] tracking-widest leading-relaxed z-50 font-din">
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
            CHROMA ORIGINALS ▾
          </span>

          {showOriginals && (
            <div className="absolute top-full left-0 bg-white shadow-lg border border-neutral-100 p-4 w-48 flex flex-col gap-3 text-[11px] tracking-widest leading-relaxed z-50 font-din">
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
    </header>
  );
}