import React from "react";
import useReveal from "../useReveal";

export default function Story() {
  const ref = useReveal(0.1);

  return (
    <section id="story" ref={ref} className="py-28 bg-roast border-y border-bark overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: real photo */}
          <div className="reveal-left relative">
            <div className="w-full h-[520px] rounded-sm relative overflow-hidden">
              <img
                src="/images/interior-1.jpg"
                alt="Zuri dining room"
                className="w-full h-full object-cover object-center"
              />
              {/* Subtle dark vignette so the overlay card is readable */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />

              {/* Chef quote card pinned to bottom */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-espresso/85 backdrop-blur-sm border border-bark p-5">
                  <p className="font-mono text-xs text-amber tracking-widest uppercase mb-1">Chef's Philosophy</p>
                  <p className="font-display font-light text-lg text-cream italic">
                    "African cuisine has always told our story. My job is simply to listen and cook."
                  </p>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-amber/30 shrink-0">
                      <img src="/images/chef.jpg" alt="Chef Amara Osei" className="w-full h-full object-cover object-top" />
                    </div>
                    <p className="font-body text-xs text-cream/50">Chef Amara Osei, Head Chef</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating year badge */}
            <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-amber flex flex-col items-center justify-center text-center shadow-xl animate-spin-slow">
              <p className="font-display font-light text-3xl text-espresso leading-none">6+</p>
              <p className="font-mono text-[9px] text-espresso/70 tracking-widest uppercase leading-tight mt-1">Years of<br/>Excellence</p>
            </div>
          </div>

          {/* Right: copy */}
          <div>
            <div className="reveal flex items-center gap-4 mb-8">
              <div className="h-px w-12 bg-amber" />
              <span className="font-mono text-xs text-amber tracking-[0.4em] uppercase">Our Story</span>
            </div>

            <h2 className="reveal font-display font-light text-5xl md:text-6xl text-cream leading-tight mb-6">
              Born from the<br />
              <em className="text-gold-gradient">soul of Africa.</em>
            </h2>

            <div className="reveal space-y-5 mb-10">
              <p className="font-body font-light text-base text-cream/60 leading-relaxed">
                Zuri was founded in 2019 with a single conviction: that African cuisine deserved a seat at the world's finest dining tables. Not fusion, not imitation. Authentic, elevated, and proudly rooted in the flavours of this continent.
              </p>
              <p className="font-body font-light text-base text-cream/60 leading-relaxed">
                Every ingredient we use is sourced from Kenyan farmers, coastal fishermen, and highland growers. We believe great food starts long before the kitchen. It starts with the land, the seasons, and the people who tend them.
              </p>
            </div>

            {/* Highlights */}
            <div className="reveal grid grid-cols-2 gap-4 mb-10">
              {[
                { label: "Farm-to-table sourcing", icon: "🌿" },
                { label: "Seasonal menus", icon: "🍂" },
                { label: "Award-winning wine list", icon: "🍷" },
                { label: "Private dining available", icon: "🕯️" },
              ].map((h) => (
                <div key={h.label} className="flex items-center gap-3 py-3 border-b border-bark/60">
                  <span className="text-lg">{h.icon}</span>
                  <span className="font-body font-light text-sm text-cream/60">{h.label}</span>
                </div>
              ))}
            </div>

            <div className="reveal">
              <a href="#reservation"
                className="inline-flex items-center gap-3 px-8 py-4 bg-amber text-espresso font-body font-medium text-sm tracking-widest uppercase hover:bg-gold transition-all duration-400">
                Reserve Your Table
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
