import React from "react";
import useReveal from "../useReveal";

const pillars = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 3C8 3 4 8 4 14s4 11 10 11 10-5 10-11S20 3 14 3z"/>
        <path d="M14 8v6l4 2"/>
      </svg>
    ),
    label: "Open Daily",
    value: "12pm to 11pm",
    note: "Lunch & Dinner",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l1-5h8l1 5"/>
        <rect x="6" y="11" width="16" height="10" rx="1"/>
        <path d="M14 15v2M10 15v2M18 15v2"/>
        <path d="M6 21h16"/>
      </svg>
    ),
    label: "Private Dining",
    value: "Up to 40 Guests",
    note: "Events & Celebrations",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 4l2 5h6l-5 4 2 6-5-3-5 3 2-6-5-4h6z"/>
      </svg>
    ),
    label: "Awards",
    value: "Best Restaurant",
    note: "Nairobi Food Awards 2024",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 14s1-1 4-1 5 2 8 2 4-1 4-1V6s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
        <line x1="5" y1="22" x2="5" y2="14"/>
      </svg>
    ),
    label: "Dress Code",
    value: "Smart Casual",
    note: "Elegant dining experience",
  },
];

export default function Experience() {
  const ref = useReveal(0.1);

  return (
    <section ref={ref} className="py-6 bg-roast border-y border-bark">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-bark">
          {pillars.map((p, i) => (
            <div key={p.label} className="reveal flex flex-col items-center text-center px-6 py-8 group hover:bg-bark/30 transition-colors duration-500"
              style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="text-amber mb-4 group-hover:scale-110 transition-transform duration-400">{p.icon}</div>
              <p className="font-mono text-xs text-amber/60 tracking-widest uppercase mb-1">{p.label}</p>
              <p className="font-display font-light text-xl text-cream mb-1">{p.value}</p>
              <p className="font-body font-light text-xs text-cream/40">{p.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
