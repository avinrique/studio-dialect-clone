"use client";

import { useRef, useState } from "react";

const items = [
  "Digital Design",
  "Web Development",
  "Brand Strategy",
  "Motion Design",
  "3D Experiences",
  "Creative Direction",
];

export default function Marquee() {
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-12 md:py-20 border-y border-surface-light overflow-hidden">
      <div
        ref={trackRef}
        className="flex whitespace-nowrap"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        style={{ animationPlayState: paused ? "paused" : "running" }}
      >
        {/* Double the items for seamless loop */}
        {[...Array(2)].map((_, setIdx) => (
          <div
            key={setIdx}
            className="flex items-center animate-marquee"
            style={{ animationPlayState: paused ? "paused" : "running" }}
          >
            {items.map((item, i) => (
              <div key={`${setIdx}-${i}`} className="flex items-center">
                <span className="text-5xl md:text-7xl lg:text-8xl font-light text-stroke tracking-tight px-4 md:px-8 hover:text-accent hover:[-webkit-text-stroke-color:var(--accent)] transition-all duration-300">
                  {item}
                </span>
                <span className="text-accent text-2xl mx-2">&#x2726;</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
