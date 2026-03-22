import React from "react";
import useReveal from "../useReveal";

const items = [
  { label: "Slow-Roast Goat Shank", size: "large", img: "/images/dish-2.jpg" },
  { label: "The Dining Room",        size: "small", img: "/images/interior-1.jpg" },
  { label: "Lobster Pilau",          size: "small", img: "/images/dish-3.jpg" },
  { label: "Private Events",         size: "small", img: "/images/interior-2.jpg" },
  { label: "Maandazi Beignets",      size: "small", img: "/images/dish-1.jpg" },
  { label: "The Bar",                size: "large", img: "/images/interior-2.jpg" },
];

function GalleryItem({ item, index }) {
  const isLarge = item.size === "large";

  return (
    <div
      className={`reveal group relative overflow-hidden cursor-pointer ${isLarge ? "row-span-2" : ""}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Real photo */}
      <img
        src={item.img}
        alt={item.label}
        className={`w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108 ${
          isLarge ? "min-h-[420px]" : "min-h-[200px]"
        }`}
        style={{ minHeight: isLarge ? "420px" : "200px" }}
      />

      {/* Hover overlay with label */}
      <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/55 transition-colors duration-500 flex items-end">
        <div className="w-full p-5 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
          <p className="font-display font-light text-lg text-cream">{item.label}</p>
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  const ref = useReveal(0.05);

  return (
    <section id="gallery" ref={ref} className="py-28">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-14">
          <div className="reveal flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-amber/30" />
            <span className="font-mono text-xs text-amber tracking-[0.4em] uppercase">Gallery</span>
            <div className="h-px w-16 bg-amber/30" />
          </div>
          <h2 className="reveal font-display font-light text-5xl md:text-6xl text-cream leading-tight">
            A feast for<br /><em className="text-gold-gradient">the eyes.</em>
          </h2>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 auto-rows-[200px]">
          {items.map((item, i) => (
            <GalleryItem key={item.label} item={item} index={i} />
          ))}
        </div>

        <div className="reveal text-center mt-10">
          <a href="#" className="font-body text-sm text-amber/60 hover:text-amber transition-colors border-b border-amber/20 hover:border-amber pb-1 tracking-widest uppercase text-xs">
            View full gallery
          </a>
        </div>
      </div>
    </section>
  );
}
