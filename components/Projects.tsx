"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCard from "./ProjectCard";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Nebula Platform",
    category: "Web Design & Development",
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
  },
  {
    title: "Quantum Dashboard",
    category: "UI/UX Design",
    gradient: "linear-gradient(135deg, #2d1b69 0%, #1a1a2e 50%, #11998e 100%)",
  },
  {
    title: "Vertex Commerce",
    category: "E-Commerce",
    gradient: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #dfff00 100%)",
  },
  {
    title: "Prism Identity",
    category: "Branding & Identity",
    gradient: "linear-gradient(135deg, #232526 0%, #414345 50%, #1a1a1a 100%)",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.querySelectorAll(":scope > div");
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.15,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 60%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-32 md:py-48 px-6 md:px-12 max-w-[1440px] mx-auto"
    >
      {/* Header */}
      <div className="flex items-end justify-between mb-16 md:mb-24">
        <div>
          <span className="font-mono text-accent text-sm tracking-widest uppercase mb-4 block">
            (02) &mdash; Selected Work
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight">
            Featured<br />
            <span className="text-stroke">Projects</span>
          </h2>
        </div>
        <a
          href="#"
          className="hidden md:flex items-center gap-2 text-text-secondary hover:text-accent transition-colors font-mono text-sm tracking-wider uppercase"
        >
          View All
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </a>
      </div>

      {/* Projects grid */}
      <div ref={cardsRef} className="grid md:grid-cols-2 gap-6 md:gap-8">
        {projects.map((project, i) => (
          <ProjectCard key={i} index={i} {...project} />
        ))}
      </div>
    </section>
  );
}
