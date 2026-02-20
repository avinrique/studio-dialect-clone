"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text reveal
      const words = textRef.current?.querySelectorAll(".reveal-word");
      if (words) {
        gsap.fromTo(
          words,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.05,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              end: "top 30%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Image parallax
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { y: 80, scale: 0.95 },
          {
            y: -40,
            scale: 1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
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
      id="about"
      className="py-32 md:py-48 px-6 md:px-12 max-w-[1440px] mx-auto"
    >
      <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
        {/* Text side */}
        <div ref={textRef}>
          <span className="font-mono text-accent text-sm tracking-widest uppercase mb-8 block">
            (01) &mdash; About
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-light leading-[1.1] mb-8">
            {"We believe in the power of ".split(" ").map((word, i) => (
              <span key={i} className="reveal-word inline-block mr-[0.3em]">
                {word}
              </span>
            ))}
            <span className="reveal-word inline-block mr-[0.3em] text-accent">
              design
            </span>
            {"to shape the future".split(" ").map((word, i) => (
              <span key={i} className="reveal-word inline-block mr-[0.3em]">
                {word}
              </span>
            ))}
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed max-w-lg">
            Our studio combines strategic thinking with cutting-edge technology
            to create digital products that push boundaries. We don&apos;t just
            build websites — we craft experiences that resonate.
          </p>
          <div className="mt-12 flex gap-12">
            <div>
              <span className="font-mono text-3xl text-accent">50+</span>
              <p className="text-text-secondary text-sm mt-1">Projects</p>
            </div>
            <div>
              <span className="font-mono text-3xl text-accent">8+</span>
              <p className="text-text-secondary text-sm mt-1">Years</p>
            </div>
            <div>
              <span className="font-mono text-3xl text-accent">30+</span>
              <p className="text-text-secondary text-sm mt-1">Clients</p>
            </div>
          </div>
        </div>

        {/* Visual side */}
        <div ref={imageRef} className="relative aspect-[4/5] overflow-hidden rounded-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-surface via-surface-light to-bg" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 border border-accent/30 rounded-full animate-spin-slow" />
            <div className="absolute w-20 h-20 border border-accent/60 rounded-full animate-spin-slow" style={{ animationDirection: "reverse" }} />
            <div className="absolute w-3 h-3 bg-accent rounded-full" />
          </div>
          <div className="absolute bottom-6 left-6 right-6">
            <p className="font-mono text-xs text-text-secondary">
              &copy; DIALECT STUDIO — EST. 2018
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
