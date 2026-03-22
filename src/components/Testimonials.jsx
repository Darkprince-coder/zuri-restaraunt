import React from "react";
import useReveal from "../useReveal";

const reviews = [
  { name: "Wanjiru M.", location: "Nairobi", quote: "The goat shank alone is worth the reservation. But it's the atmosphere that keeps you there for hours. Zuri feels like nowhere else in the city.", rating: 5 },
  { name: "James O.", location: "Mombasa", quote: "Brought my parents here for their anniversary and the staff made it feel completely personal. The food is extraordinary. Deeply Kenyan but presented beautifully.", rating: 5 },
  { name: "Fatuma A.", location: "Nairobi", quote: "As someone who grew up eating ugali and sukuma wiki every day, seeing those flavours elevated like this was genuinely moving. Chef Amara is doing something special.", rating: 5 },
  { name: "Tom & Sarah K.", location: "Visiting from London", quote: "We'd heard about Zuri before flying in. It lived up to every expectation. The best meal we had on the continent, and we've eaten everywhere.", rating: 5 },
];

function Stars({ n }) {
  return (
    <div className="flex gap-1">
      {[...Array(n)].map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#C8862A"><path d="M6 1l1.3 3.9H11L8.1 7.1l1 3.9L6 9l-3.1 2 1-3.9L1 4.9h3.7z"/></svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useReveal(0.05);

  return (
    <section ref={ref} className="py-28 border-t border-bark overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <div className="reveal flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-amber/30" />
            <span className="font-mono text-xs text-amber tracking-[0.4em] uppercase">Guest Reviews</span>
            <div className="h-px w-16 bg-amber/30" />
          </div>
          <h2 className="reveal font-display font-light text-5xl md:text-6xl text-cream leading-tight">
            Memories made<br /><em className="text-gold-gradient">at our table.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <div key={r.name}
              className="reveal group bg-roast border border-bark p-8 hover:border-amber/20 transition-all duration-500"
              style={{ transitionDelay: `${i * 100}ms` }}>
              <Stars n={r.rating} />
              <blockquote className="font-display font-light text-xl text-cream/80 leading-relaxed my-6 italic">
                "{r.quote}"
              </blockquote>
              <div className="flex items-center gap-3 pt-5 border-t border-bark">
                <div className="w-9 h-9 rounded-full bg-bark flex items-center justify-center font-display font-light text-amber text-sm">
                  {r.name[0]}
                </div>
                <div>
                  <p className="font-body font-medium text-sm text-cream">{r.name}</p>
                  <p className="font-mono text-xs text-amber/40">{r.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Awards strip */}
        <div className="reveal mt-16 flex flex-wrap items-center justify-center gap-10 pt-12 border-t border-bark">
          {[
            { award: "Best Fine Dining", year: "2024", org: "Nairobi Food Awards" },
            { award: "Best African Cuisine", year: "2023", org: "East Africa Hospitality" },
            { award: "Chef of the Year", year: "2023", org: "Kenya Culinary Guild" },
          ].map((a) => (
            <div key={a.award} className="text-center">
              <p className="font-display font-light text-2xl text-gold">★</p>
              <p className="font-display font-light text-base text-cream mt-1">{a.award}</p>
              <p className="font-mono text-xs text-amber/50 mt-0.5">{a.org} · {a.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
