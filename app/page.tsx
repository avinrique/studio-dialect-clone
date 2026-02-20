"use client";

import { useState, useCallback } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Marquee from "@/components/Marquee";
import dynamic from "next/dynamic";

const SpiralGallery = dynamic(() => import("@/components/SpiralGallery"), { ssr: false });
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  const handleLoadComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <SmoothScroll>
      <CustomCursor />
      {loading && <Loader onComplete={handleLoadComplete} />}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Marquee />
        <SpiralGallery />
        <Services />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
