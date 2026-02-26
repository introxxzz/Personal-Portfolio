"use client";

import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import LandingScreen from "@/components/LandingScreen";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CursorEffect from "@/components/CursorEffect";
import Mascot from "@/components/Mascot";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="relative">
      <CursorEffect />
      <Mascot />
      <Navigation />
      <main className="relative z-10">
        <LandingScreen />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
