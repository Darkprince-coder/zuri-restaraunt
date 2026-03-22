import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Menu from "./components/Menu";
import Story from "./components/Story";
import Gallery from "./components/Gallery";
import Reservation from "./components/Reservation";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-espresso text-cream font-body grain">
      <Navbar />
      <Hero />
      <Experience />
      <Menu />
      <Story />
      <Gallery />
      <Reservation />
      <Testimonials />
      <Footer />
    </div>
  );
}
