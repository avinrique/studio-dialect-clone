"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";

interface ProjectCardProps {
  title: string;
  category: string;
  gradient: string;
  index: number;
}

export default function ProjectCard({ title, category, gradient, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleEnter = () => {
    setHovered(true);
    if (imageRef.current) {
      gsap.to(imageRef.current, { scale: 1.05, duration: 0.6, ease: "power2.out" });
    }
    if (overlayRef.current) {
      gsap.to(overlayRef.current, { opacity: 1, duration: 0.4 });
    }
  };

  const handleLeave = () => {
    setHovered(false);
    if (imageRef.current) {
      gsap.to(imageRef.current, { scale: 1, duration: 0.6, ease: "power2.out" });
    }
    if (overlayRef.current) {
      gsap.to(overlayRef.current, { opacity: 0, duration: 0.4 });
    }
  };

  return (
    <div
      ref={cardRef}
      className="group relative overflow-hidden rounded-sm"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      data-cursor="pointer"
    >
      {/* Image/gradient area */}
      <div
        ref={imageRef}
        className="aspect-[16/10] w-full"
        style={{ background: gradient }}
      >
        <div className="w-full h-full flex items-center justify-center">
          <span className="font-mono text-8xl font-light text-white/10">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Hover overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-bg/60 backdrop-blur-sm flex items-center justify-center opacity-0"
      >
        <div className="text-center">
          <span className="text-accent font-mono text-sm tracking-widest uppercase block mb-2">
            View Project
          </span>
          <svg
            className="w-12 h-12 mx-auto text-accent"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M7 17L17 7M17 7H7M17 7v10"
            />
          </svg>
        </div>
      </div>

      {/* Info bar */}
      <div className="p-4 md:p-6 flex items-center justify-between">
        <div>
          <h3 className={`text-lg md:text-xl font-light transition-colors duration-300 ${hovered ? "text-accent" : "text-text-primary"}`}>
            {title}
          </h3>
          <span className="font-mono text-text-secondary text-xs tracking-wider uppercase">
            {category}
          </span>
        </div>
        <span className="font-mono text-text-secondary text-sm">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
