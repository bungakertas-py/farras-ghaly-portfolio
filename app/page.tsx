"use client";

import { useState } from "react";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import FeaturedProjects from "./components/featured/FeaturedProjects";
import InteractiveMap from "./components/map/InteractiveMap";
import Documentation from "./components/documentation/Documentation";
import Credentials from "./components/credentials/Credentials";
import Contact from "./components/contact/Contact";

export default function Home() {
  const [mapOpen, setMapOpen] = useState(false);
  const openMap = () => setMapOpen(true);
  const closeMap = () => setMapOpen(false);

  return (
    <main className="flex flex-1 flex-col">
      <Hero onOpenMap={openMap} />
      <About />
      <FeaturedProjects onOpenMap={openMap} />
      <Documentation />
      <Credentials />
      <Contact />
      <InteractiveMap isOpen={mapOpen} onClose={closeMap} />
    </main>
  );
}
