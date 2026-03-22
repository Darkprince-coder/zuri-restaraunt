import React, { useState, useEffect } from "react";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "Our Story", href: "#story" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
      scrolled ? "bg-espresso/95 backdrop-blur-md border-b border-bark" : "bg-transparent"
    }`}>
      <nav className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex flex-col items-center leading-none group">
          <span className="font-display font-light text-2xl tracking-[0.3em] text-cream uppercase group-hover:text-gold transition-colors duration-500">Zuri</span>
          <span className="font-mono text-[9px] tracking-[0.5em] text-amber uppercase mt-0.5">Nairobi</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="font-body text-sm font-light tracking-widest text-cream/60 hover:text-cream uppercase transition-colors duration-300">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Reserve CTA */}
        <a href="#reservation"
          className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 border border-amber/50 text-amber font-body text-xs font-medium tracking-widest uppercase hover:bg-amber hover:text-espresso transition-all duration-400">
          Reserve a Table
        </a>

        {/* Mobile toggle */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 p-1">
          <span className={`block w-6 h-px bg-cream transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
          <span className={`block w-6 h-px bg-cream transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-px bg-cream transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`md:hidden bg-roast border-b border-bark overflow-hidden transition-all duration-500 ${menuOpen ? "max-h-80" : "max-h-0"}`}>
        <ul className="flex flex-col px-8 py-6 gap-5">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} onClick={() => setMenuOpen(false)}
                className="font-body text-sm tracking-widest text-cream/60 hover:text-cream uppercase transition-colors">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#reservation" onClick={() => setMenuOpen(false)}
              className="inline-flex px-6 py-2.5 border border-amber/50 text-amber text-xs tracking-widest uppercase hover:bg-amber hover:text-espresso transition-all duration-300">
              Reserve a Table
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
