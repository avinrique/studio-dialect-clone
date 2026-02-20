"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Digital Strategy",
    description:
      "We define clear digital roadmaps and strategies that align with your business goals, ensuring every decision drives measurable results.",
  },
  {
    title: "UI/UX Design",
    description:
      "Crafting intuitive, visually stunning interfaces that delight users. From wireframes to pixel-perfect designs, we obsess over every detail.",
  },
  {
    title: "Web Development",
    description:
      "Building performant, scalable web applications with modern technologies. We write clean, maintainable code that stands the test of time.",
  },
  {
    title: "Motion & 3D",
    description:
      "Bringing interfaces to life with thoughtful animations and immersive 3D experiences that create memorable digital moments.",
  },
  {
    title: "Brand Identity",
    description:
      "Creating cohesive brand systems that communicate your unique story. From logos to guidelines, we build identities that resonate.",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll(".service-item");
      if (items) {
        gsap.fromTo(
          items,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.6,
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
      id="services"
      className="py-32 md:py-48 px-6 md:px-12 max-w-[1440px] mx-auto"
    >
      <div className="grid md:grid-cols-[1fr_2fr] gap-16 md:gap-24">
        {/* Left header */}
        <div>
          <span className="font-mono text-accent text-sm tracking-widest uppercase mb-4 block">
            (03) &mdash; Services
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-6">
            What we<br />
            <span className="text-accent">do best</span>
          </h2>
          <p className="text-text-secondary text-base leading-relaxed">
            End-to-end digital services that transform ideas into exceptional
            digital products.
          </p>
        </div>

        {/* Right list */}
        <div>
          {services.map((service, i) => (
            <div
              key={i}
              className="service-item border-t border-surface-light"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 md:py-8 flex items-center justify-between text-left group"
                data-cursor="pointer"
              >
                <div className="flex items-center gap-6">
                  <span className="font-mono text-text-secondary text-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className={`text-xl md:text-2xl lg:text-3xl font-light transition-colors duration-300 ${
                      openIndex === i
                        ? "text-accent"
                        : "text-text-primary group-hover:text-accent"
                    }`}
                  >
                    {service.title}
                  </h3>
                </div>
                <span
                  className={`text-2xl text-text-secondary transition-transform duration-300 ${
                    openIndex === i ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
              <div
                className="overflow-hidden transition-all duration-500 ease-in-out"
                style={{
                  maxHeight: openIndex === i ? "200px" : "0px",
                  opacity: openIndex === i ? 1 : 0,
                }}
              >
                <p className="text-text-secondary text-base leading-relaxed pb-6 md:pb-8 pl-14 md:pl-16 max-w-xl">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
          {/* Bottom border */}
          <div className="border-t border-surface-light" />
        </div>
      </div>
    </section>
  );
}
