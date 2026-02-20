"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Project data with gradient colors for placeholder textures
const projects = [
  { title: "Montblanc", colors: ["#1a1a2e", "#16213e", "#0f3460"] },
  { title: "Nike Air Max", colors: ["#2d1b69", "#1a1a2e", "#11998e"] },
  { title: "Google Pixel", colors: ["#0a0a0a", "#333", "#dfff00"] },
  { title: "Face Your Fears", colors: ["#8B0000", "#1a0000", "#ff4444"] },
  { title: "Blossom & Bloom", colors: ["#2e1a2e", "#3e1640", "#603060"] },
  { title: "Skimasters", colors: ["#1a2e1a", "#16403e", "#34605f"] },
  { title: "Vectiv", colors: ["#0a0a1a", "#1a1a3a", "#4444ff"] },
  { title: "CloudTech", colors: ["#1a1a1a", "#2a2a2a", "#00aaff"] },
  { title: "Apple Vision", colors: ["#1a1a2e", "#2e2e4e", "#888"] },
  { title: "Chrome Lab", colors: ["#2e2e0a", "#4a4a1a", "#aaaa00"] },
  { title: "Hummingbird", colors: ["#0a2e2e", "#1a4040", "#00dddd"] },
  { title: "Mountain View", colors: ["#1a3e1a", "#2e5e2e", "#44aa44"] },
  { title: "St. Gervais", colors: ["#2e1a0a", "#5e3a1a", "#dd8844"] },
  { title: "Chameleon", colors: ["#0a1a2e", "#1a3050", "#3388cc"] },
  { title: "Red Room", colors: ["#2e0a0a", "#5e1a1a", "#cc3333"] },
  { title: "Abstract", colors: ["#1a0a2e", "#3a1a5e", "#8833cc"] },
  { title: "Neon City", colors: ["#0a0a1a", "#1a1a3a", "#ff00ff"] },
  { title: "Polar", colors: ["#1a2e3e", "#2e4e5e", "#88ccdd"] },
  { title: "Cosmos", colors: ["#0a0a1e", "#1a1a3e", "#6644ff"] },
  { title: "Goldframe", colors: ["#2e2a0a", "#5e5a1a", "#ddcc44"] },
  { title: "Oceanic", colors: ["#0a1a2a", "#1a3a5a", "#2288bb"] },
  { title: "Flora", colors: ["#1a2e1a", "#2a4e2a", "#66bb66"] },
  { title: "Ember", colors: ["#2e1a0a", "#5e3a1a", "#ff6633"] },
  { title: "Twilight", colors: ["#1a0a2e", "#2a1a4e", "#9966ff"] },
];

// Generate a gradient texture on a canvas
function createGradientTexture(
  colors: string[],
  title: string,
  width = 512,
  height = 340
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  // Draw gradient background
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, colors[0]);
  gradient.addColorStop(0.5, colors[1]);
  gradient.addColorStop(1, colors[2]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Add subtle noise
  const imageData = ctx.getImageData(0, 0, width, height);
  for (let i = 0; i < imageData.data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 20;
    imageData.data[i] += noise;
    imageData.data[i + 1] += noise;
    imageData.data[i + 2] += noise;
  }
  ctx.putImageData(imageData, 0, 0);

  // Add title text
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.font = "bold 28px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(title.toUpperCase(), width / 2, height / 2 + 10);

  // Add subtle border
  ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, width - 2, height - 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// Single image card on the spiral
function SpiralCard({
  index,
  total,
  radius,
  turnsCount,
  scrollProgress,
  project,
}: {
  index: number;
  total: number;
  radius: number;
  turnsCount: number;
  scrollProgress: React.MutableRefObject<number>;
  project: (typeof projects)[number];
}) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const cardWidth = 2.4;
  const cardHeight = 1.6;

  // Each card's base angle and height in the spiral
  const perRow = 6;
  const row = Math.floor(index / perRow);
  const col = index % perRow;
  const baseAngle = (col / perRow) * Math.PI * 2 + row * 0.3; // slight spiral offset per row
  const baseY = -row * (cardHeight + 0.3);

  const texture = useMemo(
    () => createGradientTexture(project.colors, project.title),
    [project]
  );

  useFrame(() => {
    if (!meshRef.current) return;

    const scroll = scrollProgress.current;

    // Rotate the whole spiral based on scroll
    const rotationOffset = scroll * Math.PI * 2 * turnsCount;
    const angle = baseAngle + rotationOffset;

    // Position on cylinder surface
    meshRef.current.position.x = Math.sin(angle) * radius;
    meshRef.current.position.z = Math.cos(angle) * radius;
    meshRef.current.position.y = baseY + scroll * total * 0.18;

    // Face outward from cylinder center
    meshRef.current.rotation.y = angle + Math.PI;
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[cardWidth, cardHeight]} />
      <meshBasicMaterial map={texture} side={THREE.DoubleSide} />
    </mesh>
  );
}

// The 3D spiral scene
function SpiralScene({
  scrollProgress,
}: {
  scrollProgress: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null!);
  const { camera } = useThree();

  const radius = 5;
  const turnsCount = 1.5;

  useEffect(() => {
    // Position camera
    (camera as THREE.PerspectiveCamera).fov = 50;
    (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    camera.position.set(0, 0, 9);
  }, [camera]);

  // Gentle idle sway
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.x = Math.sin(t * 0.1) * 0.02;
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 10, 5]} intensity={0.5} />
      {projects.map((project, i) => (
        <SpiralCard
          key={i}
          index={i}
          total={projects.length}
          radius={radius}
          turnsCount={turnsCount}
          scrollProgress={scrollProgress}
          project={project}
        />
      ))}
    </group>
  );
}

export default function SpiralGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = sectionRef.current.offsetHeight;
      const viewportHeight = window.innerHeight;

      // Calculate progress: 0 when section enters viewport, 1 when it leaves
      const totalTravel = sectionHeight + viewportHeight;
      const traveled = viewportHeight - rect.top;
      const progress = Math.max(0, Math.min(1, traveled / totalTravel));

      scrollProgress.current = progress;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full"
      style={{ height: "200vh" }}
    >
      {/* Sticky canvas container */}
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        {/* Header overlay */}
        <div className="absolute top-0 left-0 w-full z-10 px-6 md:px-12 pt-32 pointer-events-none">
          <div className="max-w-[1440px] mx-auto flex items-end justify-between">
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
              className="hidden md:flex items-center gap-2 text-text-secondary hover:text-accent transition-colors font-mono text-sm tracking-wider uppercase pointer-events-auto"
            >
              View All
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
          </div>
        </div>

        {/* 3D Canvas */}
        {mounted && (
          <Canvas
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <SpiralScene scrollProgress={scrollProgress} />
          </Canvas>
        )}

        {/* Corner crosses - decorative elements like the original */}
        <div className="absolute top-1/2 left-[15%] -translate-y-1/2 text-text-secondary text-2xl opacity-30 pointer-events-none select-none">
          &#x2719;
        </div>
        <div className="absolute top-1/2 right-[15%] -translate-y-1/2 text-text-secondary text-2xl opacity-30 pointer-events-none select-none">
          &#x2719;
        </div>
      </div>
    </section>
  );
}
