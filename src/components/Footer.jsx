import React from "react";

export default function Footer() {
  return (
    <footer className="bg-roast border-t border-bark pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-14">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-5">
              <p className="font-display font-light text-3xl tracking-[0.3em] text-cream uppercase">Zuri</p>
              <p className="font-mono text-[10px] tracking-[0.5em] text-amber uppercase mt-0.5">Fine Dining · Nairobi</p>
            </div>
            <p className="font-body font-light text-sm text-cream/40 leading-relaxed max-w-xs mb-6">
              Contemporary African cuisine in the heart of Nairobi. Where every meal becomes a memory.
            </p>
            <div className="flex gap-3">
              {["IG", "FB", "TW"].map((s) => (
                <a key={s} href="#" className="w-9 h-9 border border-bark flex items-center justify-center font-mono text-xs text-cream/40 hover:text-amber hover:border-amber/40 transition-all duration-300">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="font-mono text-xs text-amber/60 tracking-widest uppercase mb-5">Navigate</p>
            <ul className="space-y-3">
              {["Menu", "Our Story", "Gallery", "Private Dining", "Press"].map((l) => (
                <li key={l}><a href="#" className="font-body font-light text-sm text-cream/40 hover:text-cream transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Hours & location */}
          <div>
            <p className="font-mono text-xs text-amber/60 tracking-widest uppercase mb-5">Visit Us</p>
            <div className="space-y-4 font-body font-light text-sm text-cream/40">
              <div>
                <p className="text-cream/60 mb-1">Hours</p>
                <p>Monday to Sunday</p>
                <p>12:00pm to 11:00pm</p>
              </div>
              <div>
                <p className="text-cream/60 mb-1">Address</p>
                <p>Westlands, Nairobi</p>
                <p>Kenya</p>
              </div>
              <div>
                <p className="text-cream/60 mb-1">Reservations</p>
                <a href="tel:+254700000000" className="hover:text-amber transition-colors">+254 700 000 000</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-bark">
          <p className="font-mono text-xs text-cream/20">© {new Date().getFullYear()} Zuri Restaurant. All rights reserved.</p>
          <p className="font-mono text-xs text-cream/20">
            Designed & built by{" "}
            <a href="#" className="text-amber/60 hover:text-amber transition-colors">Joseph Maina</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
