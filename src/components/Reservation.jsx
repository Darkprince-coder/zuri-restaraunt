import React, { useState } from "react";
import useReveal from "../useReveal";

export default function Reservation() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "", time: "", guests: "2", occasion: "" });
  const [submitted, setSubmitted] = useState(false);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
  };

  const ref = useReveal(0.1);

  const inputClass = "w-full bg-transparent border-b border-bark focus:border-amber outline-none font-body font-light text-sm text-cream py-3 placeholder-cream/20 transition-colors duration-300";
  const labelClass = "font-mono text-[10px] text-amber/60 tracking-widest uppercase mb-1 block";

  return (
    <section id="reservation" ref={ref} className="py-28 bg-roast border-t border-bark">
      <div className="max-w-5xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* Left: info */}
          <div>
            <div className="reveal flex items-center gap-4 mb-8">
              <div className="h-px w-12 bg-amber" />
              <span className="font-mono text-xs text-amber tracking-[0.4em] uppercase">Reservations</span>
            </div>
            <h2 className="reveal font-display font-light text-5xl md:text-6xl text-cream leading-tight mb-6">
              Reserve your<br /><em className="text-gold-gradient">evening.</em>
            </h2>
            <p className="reveal font-body font-light text-base text-cream/50 leading-relaxed mb-10">
              We recommend booking at least 48 hours in advance. For large groups or special occasions, please contact us directly so we can make your evening unforgettable.
            </p>

            {/* Contact details */}
            <div className="reveal space-y-5">
              {[
                { label: "Phone", value: "+254 700 000 000", icon: "📞" },
                { label: "Email", value: "hello@zurinairobi.com", icon: "✉️" },
                { label: "Location", value: "Westlands, Nairobi, Kenya", icon: "📍" },
                { label: "Hours", value: "Daily, 12pm to 11pm", icon: "🕐" },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4 py-4 border-b border-bark/50">
                  <span className="text-lg w-6">{c.icon}</span>
                  <div>
                    <p className="font-mono text-[10px] text-amber/50 tracking-widest uppercase">{c.label}</p>
                    <p className="font-body font-light text-sm text-cream/70 mt-0.5">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="reveal">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-20 text-center gap-5">
                <div className="w-16 h-16 rounded-full border border-amber flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="#C8862A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <p className="font-display font-light text-3xl text-cream">Reservation received.</p>
                <p className="font-body font-light text-sm text-cream/50">We'll confirm your booking within 24 hours via email.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-7">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input type="text" name="name" value={form.name} onChange={onChange} required placeholder="Your name" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Email</label>
                    <input type="email" name="email" value={form.email} onChange={onChange} required placeholder="your@email.com" className={inputClass} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Phone</label>
                    <input type="tel" name="phone" value={form.phone} onChange={onChange} placeholder="+254 700 000 000" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Number of Guests</label>
                    <select name="guests" value={form.guests} onChange={onChange} className={`${inputClass} cursor-pointer`}>
                      {[1,2,3,4,5,6,7,8,"9+"].map(n => (
                        <option key={n} value={n} className="bg-roast text-cream">{n} {n === 1 ? "Guest" : "Guests"}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Preferred Date</label>
                    <input type="date" name="date" value={form.date} onChange={onChange} required className={`${inputClass} [color-scheme:dark]`} />
                  </div>
                  <div>
                    <label className={labelClass}>Preferred Time</label>
                    <select name="time" value={form.time} onChange={onChange} className={`${inputClass} cursor-pointer`}>
                      <option value="" className="bg-roast">Select time</option>
                      {["12:00pm","12:30pm","1:00pm","1:30pm","7:00pm","7:30pm","8:00pm","8:30pm","9:00pm"].map(t => (
                        <option key={t} value={t} className="bg-roast text-cream">{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Special Occasion (optional)</label>
                  <input type="text" name="occasion" value={form.occasion} onChange={onChange} placeholder="Birthday, anniversary, business dinner..." className={inputClass} />
                </div>

                <button type="submit"
                  className="w-full py-4 bg-amber text-espresso font-body font-medium text-sm tracking-widest uppercase hover:bg-gold transition-all duration-400 mt-2">
                  Confirm Reservation
                </button>

                <p className="font-mono text-[10px] text-cream/20 text-center tracking-widest">
                  By reserving, you agree to our cancellation policy. Free cancellation up to 24 hours before.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
