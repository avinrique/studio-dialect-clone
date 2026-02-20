"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 3.2 });

    // Headline words
    if (headlineRef.current) {
      const words = headlineRef.current.querySelectorAll(".word");
      tl.fromTo(
        words,
        { y: 120, opacity: 0, rotateX: -40 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          stagger: 0.12,
          duration: 1,
          ease: "power3.out",
        }
      );
    }

    // Subtitle
    tl.fromTo(
      subRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
      "-=0.5"
    );

    // Scroll indicator
    tl.fromTo(
      scrollRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6 },
      "-=0.3"
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      <HeroScene />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h1
          ref={headlineRef}
          className="text-[clamp(2.5rem,8vw,8rem)] font-light leading-[0.95] tracking-tight mb-8"
          style={{ perspective: "1000px" }}
        >
          <span className="word inline-block">We </span>
          <span className="word inline-block">craft </span>
          <span className="word inline-block text-accent">digital </span>
          <br className="hidden md:block" />
          <span className="word inline-block">experiences</span>
        </h1>
        <p
          ref={subRef}
          className="font-mono text-text-secondary text-sm md:text-base tracking-wider uppercase max-w-xl mx-auto"
        >
          A digital production studio building immersive web experiences through
          design, motion &amp; technology
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-text-secondary text-xs tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-surface-light relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-accent animate-bounce" />
        </div>
      </div>
    </section>
  );
}
