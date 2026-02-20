"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll(".cta-line");
        gsap.fromTo(
          lines,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.15,
            duration: 0.8,
            ease: "power3.out",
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
      id="contact"
      className="py-32 md:py-48 px-6 md:px-12 max-w-[1440px] mx-auto"
    >
      <div className="text-center">
        <span className="font-mono text-accent text-sm tracking-widest uppercase mb-12 block">
          (04) &mdash; Get in Touch
        </span>

        <h2
          ref={headlineRef}
          className="text-5xl md:text-7xl lg:text-[8rem] font-light tracking-tight leading-[1] mb-12"
        >
          <span className="cta-line block">Let&apos;s create</span>
          <span className="cta-line block text-stroke">something</span>
          <span className="cta-line block">
            <span className="text-accent">together</span>
          </span>
        </h2>

        <a
          href="mailto:hello@dialect.studio"
          className="inline-block px-10 py-5 border border-accent text-accent font-mono text-sm tracking-widest uppercase hover:bg-accent hover:text-bg transition-all duration-400 rounded-sm"
          data-cursor="pointer"
        >
          Start a Project
        </a>

        <div className="mt-20 flex flex-wrap justify-center gap-8">
          {["Twitter", "Instagram", "Dribbble", "LinkedIn"].map((social) => (
            <a
              key={social}
              href="#"
              className="text-text-secondary hover:text-accent transition-colors font-mono text-sm tracking-wider uppercase"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
