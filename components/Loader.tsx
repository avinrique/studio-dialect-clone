"use client";

import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const shapesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const duration = 2.5;
    const obj = { val: 0 };

    gsap.to(obj, {
      val: 100,
      duration,
      ease: "power2.inOut",
      onUpdate: () => {
        setProgress(Math.round(obj.val));
      },
      onComplete: () => {
        // Animate out
        const tl = gsap.timeline({
          onComplete: () => onComplete(),
        });

        tl.to(shapesRef.current, {
          opacity: 0,
          scale: 0.8,
          duration: 0.4,
          ease: "power2.in",
        })
          .to(
            counterRef.current,
            {
              opacity: 0,
              y: -30,
              duration: 0.3,
              ease: "power2.in",
            },
            "<"
          )
          .to(overlayRef.current, {
            yPercent: -100,
            duration: 0.8,
            ease: "power3.inOut",
          });
      },
    });

    // Animate shapes in
    if (shapesRef.current) {
      const shapes = shapesRef.current.children;
      gsap.fromTo(
        shapes,
        { opacity: 0, scale: 0, rotation: -180 },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.7)",
        }
      );
    }
  }, [onComplete]);

  return (
    <div ref={overlayRef} className="loader-overlay">
      {/* Animated shapes */}
      <div ref={shapesRef} className="flex gap-6 mb-12">
        <div className="w-4 h-4 bg-accent rounded-full" />
        <div className="w-4 h-4 border border-accent rotate-45" />
        <div className="w-4 h-4 bg-accent" style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }} />
        <div className="w-4 h-4 border border-accent rounded-full" />
      </div>

      {/* Counter */}
      <span
        ref={counterRef}
        className="font-mono text-[8rem] md:text-[12rem] font-light text-text-primary leading-none tracking-tighter"
      >
        {String(progress).padStart(3, "0")}
      </span>

      {/* Progress bar */}
      <div className="loader-progress-bar">
        <div
          className="loader-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
