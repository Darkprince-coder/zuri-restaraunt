import React, { useState, useEffect, useRef } from "react";
import useReveal from "../useReveal";

const categories = ["All", "Starters", "Mains", "Desserts", "Drinks"];

const dishes = [
  { name: "Nyama Choma Tartare", category: "Starters", price: "KSh 1,200", desc: "Finely chopped dry-aged beef, kachumbari salsa, cured egg yolk and crispy ugali chips.", badge: "Chef's Pick" },
  { name: "Sukuma Wiki Velouté", category: "Starters", price: "KSh 950", desc: "Silky collard green soup with coconut cream, toasted sesame and crispy shallots.", badge: "Vegan" },
  { name: "Tilapia Ceviche", category: "Starters", price: "KSh 1,100", desc: "Lake Victoria tilapia, lime, green mango, chilli and coriander oil.", badge: null },
  { name: "Slow-Roast Goat Shank", category: "Mains", price: "KSh 3,200", desc: "12-hour roasted goat with pilau-spiced jus, creamy mashed cassava and pickled red onion.", badge: "Signature" },
  { name: "Lobster Pilau", category: "Mains", price: "KSh 4,500", desc: "Coast-spiced pilau rice with a whole lobster tail, coconut-tamarind broth and lime.", badge: "Chef's Pick" },
  { name: "Plantain-Crusted Chicken", category: "Mains", price: "KSh 2,400", desc: "Free-range chicken breast with a plantain crust, groundnut sauce and charred broccolini.", badge: null },
  { name: "Forest Mushroom Risotto", category: "Mains", price: "KSh 2,100", desc: "Wild Kenyan forest mushrooms, arborio rice, truffle oil, aged parmesan and fresh thyme.", badge: "Vegan" },
  { name: "Maandazi Beignets", category: "Desserts", price: "KSh 850", desc: "Light fried dough with cardamom custard, mango coulis and toasted coconut flakes.", badge: null },
  { name: "Chocolate and Chilli Fondant", category: "Desserts", price: "KSh 950", desc: "70% dark chocolate with bird's eye chilli, vanilla bean ice cream and praline crumble.", badge: "Signature" },
  { name: "Tamarind Creme Brulee", category: "Desserts", price: "KSh 900", desc: "Classic brulee infused with tamarind, topped with candied hibiscus and ginger tuile.", badge: null },
  { name: "Dawa Cocktail", category: "Drinks", price: "KSh 750", desc: "Vodka, lime, honey and fresh ginger. The classic Kenyan remedy, served properly.", badge: "Popular" },
  { name: "Hibiscus Mocktail", category: "Drinks", price: "KSh 550", desc: "Hibiscus tea with rosemary syrup, lime, sparkling water and a dried flower garnish.", badge: "Alcohol-Free" },
];

function DishCard({ dish }) {
  return (
    <div className="group border-b border-bark/60 py-6 flex items-start justify-between gap-6 hover:bg-roast/40 transition-colors duration-500 px-2 -mx-2 cursor-default animate-fade-in">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2 flex-wrap">
          <h3 className="font-display font-light text-xl text-cream group-hover:text-gold transition-colors duration-300">{dish.name}</h3>
          {dish.badge && (
            <span className="font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 border border-amber/30 text-amber/70">{dish.badge}</span>
          )}
        </div>
        <p className="font-body font-light text-sm text-cream/40 leading-relaxed">{dish.desc}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className="font-display font-light text-lg text-amber">{dish.price}</p>
      </div>
    </div>
  );
}

export default function Menu() {
  const [active, setActive] = useState("All");
  const ref = useReveal(0.05);

  const filtered = active === "All" ? dishes : dishes.filter(d => d.category === active);

  return (
    <section id="menu" ref={ref} className="py-28">
      <div className="max-w-4xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-amber/30" />
            <span className="font-mono text-xs text-amber tracking-[0.4em] uppercase">Our Menu</span>
            <div className="h-px w-16 bg-amber/30" />
          </div>
          <h2 className="reveal font-display font-light text-5xl md:text-6xl text-cream leading-tight mb-4">
            A journey through<br /><em className="text-gold-gradient">African flavours.</em>
          </h2>
          <p className="reveal font-body font-light text-base text-cream/50 max-w-md mx-auto leading-relaxed">
            Every dish tells a story of ingredients sourced from Kenyan farms, coastal spice routes and generations of culinary tradition.
          </p>
        </div>

        {/* Category filter */}
        <div className="reveal flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 font-body text-xs tracking-widest uppercase transition-all duration-300 ${
                active === cat
                  ? "bg-amber text-espresso"
                  : "border border-bark text-cream/40 hover:border-amber/40 hover:text-cream/70"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div key={active}>
          {filtered.map((dish) => (
            <DishCard key={dish.name} dish={dish} />
          ))}
        </div>

        {/* Download CTA */}
        <div className="reveal text-center mt-12">
          <a href="#" className="inline-flex items-center gap-3 font-body text-sm text-amber/70 hover:text-amber transition-colors duration-300 border-b border-amber/20 hover:border-amber pb-1">
            Download full menu (PDF)
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 2v8M3 7l4 4 4-4M2 11h10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
