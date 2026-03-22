import React, { useEffect, useRef } from "react";

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll(".h-in");
    els?.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(32px)";
      setTimeout(() => {
        el.style.transition = "opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 200 + i * 180);
    });
  }, []);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Full-screen hero background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Zuri fine dining"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-espresso/70" />
        {/* Left-to-right fade */}
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-espresso/40 to-transparent" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-espresso to-transparent" />
      </div>

      {/* featured dish image  */}
      <div className="absolute right-0 top-0 bottom-0 w-[42%] hidden lg:block overflow-hidden">
        <img
          src="/images/dish-1.jpg"
          alt="Signature dish"
          className="w-full h-full object-cover object-center scale-105 hover:scale-100 transition-transform duration-1000"
        />
        {/* Blend left edge into the hero overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/20 to-transparent" />
        {/* Subtle amber glow at centre of dish */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber/5 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full pt-24 pb-20">
        <div className="max-w-2xl">
          {/* Label */}
          <div className="h-in flex items-center gap-4 mb-8">
            <div className="h-px w-12 bg-amber" />
            <span className="font-mono text-xs text-amber tracking-[0.4em] uppercase">Est. 2019 · Nairobi, Kenya</span>
          </div>

          {/* Headline */}
          <h1 className="h-in font-display font-light text-6xl md:text-7xl lg:text-8xl leading-[0.92] text-cream mb-6">
            Where every<br />
            meal becomes<br />
            <em className="text-gold-gradient font-normal">a memory.</em>
          </h1>

          {/* Subtext */}
          <p className="h-in font-body font-light text-lg text-cream/60 leading-relaxed max-w-md mb-10">
            Contemporary African cuisine crafted with heirloom ingredients, told through the
            flavours and traditions of the continent.
          </p>

          {/* CTAs */}
          <div className="h-in flex flex-wrap gap-4 mb-14">
            <a href="#reservation"
              className="inline-flex items-center gap-3 px-8 py-4 bg-amber text-espresso font-body font-medium text-sm tracking-widest uppercase hover:bg-gold transition-all duration-400 hover:scale-105">
              Reserve a Table
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <a href="#menu"
              className="inline-flex items-center gap-3 px-8 py-4 border border-cream/20 text-cream/70 font-body font-light text-sm tracking-widest uppercase hover:border-cream/50 hover:text-cream transition-all duration-400">
              View Menu
            </a>
          </div>

          {/* Stats row */}
          <div className="h-in flex gap-10 pt-8 border-t border-cream/10">
            {[
              { value: "6+", label: "Years of excellence" },
              { value: "12", label: "Signature dishes" },
              { value: "4.9★", label: "Average rating" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display font-light text-3xl text-gold">{s.value}</p>
                <p className="font-body font-light text-xs text-cream/40 tracking-widest uppercase mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="font-mono text-xs text-cream tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-cream to-transparent animate-float" />
      </div>
    </section>
  );
}
