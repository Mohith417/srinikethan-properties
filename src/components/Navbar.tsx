"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

type NavLink = { label: string; href: string; external?: boolean };

const links: NavLink[] = [
  { label: "Summary", href: "#summary" },
  { label: "Concept", href: "#concept" },
  { label: "3D View", href: "#map" },
  { label: "Localities & Amenities", href: "#location" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? "hairline border-b bg-obsidian/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        <a href="#top" className="leading-none flex items-center gap-2" aria-label="Srinikethan Properties home">
          <img src="/logo-transparent.webp" alt="Srinikethan Properties logo" className="hidden h-8 w-auto sm:block" />
          <span className="block font-serif text-lg tracking-[0.1em] text-ivory md:text-2xl md:tracking-[0.18em]">SRINIKETHAN</span>
          <span className="block text-[0.5rem] tracking-[0.4em] text-gold md:text-[0.6rem] md:tracking-[0.55em]">PROPERTIES</span>
        </a>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="text-xs tracking-[0.2em] text-mist uppercase transition hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="/survey/survey-sketch.png"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden bg-gold px-6 py-3 text-xs font-medium tracking-[0.2em] text-obsidian transition hover:bg-gold-soft xl:inline-block"
        >
          SURVEY SKETCH
        </a>

        <button
          className="text-ivory xl:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-6 px-6 pb-8 xl:hidden" aria-label="Mobile">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={() => setOpen(false)}
              className="text-sm tracking-[0.25em] text-ivory uppercase"
            >
              {l.label}
            </a>
          ))}
          <a href="/survey/survey-sketch.png" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="bg-gold px-6 py-4 text-center text-xs font-medium tracking-[0.2em] text-obsidian">
            SURVEY SKETCH
          </a>
        </nav>
      )}
    </header>
  );
}
