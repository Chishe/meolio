"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const timeout = setTimeout(() => {
      el.classList.add("visible");
    }, 100);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(110,231,183,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(110,231,183,0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(110,231,183,0.4) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div
        ref={containerRef}
        className="animate-on-scroll relative z-10 max-w-5xl mx-auto px-6 text-center"
      >
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#1e1e2e] bg-[#111118] mb-10 text-sm font-mono text-[#6ee7b7]">
          <span className="w-2 h-2 rounded-full bg-[#6ee7b7] animate-pulse" />
          Available for work
        </div>

        {/* Main heading */}
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-6 leading-none">
          <span className="text-[#e8e8f0]">Fullstack</span>
          <br />
          <span className="gradient-text">Developer</span>
        </h1>

        {/* Sub heading */}
        <p className="text-xl md:text-2xl text-[#8888a0] max-w-2xl mx-auto mb-4 leading-relaxed">
          Building high-performance web applications for{" "}
          <span className="text-[#e8e8f0]">industrial & enterprise</span>{" "}
          environments
        </p>

        {/* Tech stack inline */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 font-mono text-sm">
          {["Next.js", "React", "TypeScript", "PostgreSQL", "Node.js"].map(
            (tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded border border-[#1e1e2e] text-[#8888a0] hover:border-[#6ee7b7] hover:text-[#6ee7b7] transition-colors duration-300"
              >
                {tech}
              </span>
            )
          )}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-4 rounded-lg bg-[#6ee7b7] text-[#0a0a0f] font-semibold hover:bg-[#3ecf8e] transition-all duration-300 hover:scale-105 active:scale-95"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-lg border border-[#1e1e2e] text-[#e8e8f0] font-semibold hover:border-[#6ee7b7] hover:text-[#6ee7b7] transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#8888a0] text-xs font-mono">
          <span>scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#8888a0] to-transparent" />
        </div>
      </div>
    </section>
  );
}
