"use client";

import { useEffect, useRef, useState } from "react";

interface Project {
  title: string;
  description: string;
  longDesc: string;
  tags: string[];
  status: "Production" | "Beta" | "Maintenance";
  year: string;
  metrics?: string;
}

const projects: Project[] = [
  {
    title: "OEE Dashboard",
    description:
      "Real-time Overall Equipment Effectiveness monitoring system for manufacturing plants",
    longDesc:
      "Full-stack dashboard collecting machine data via MQTT/OPC-UA, aggregating KPIs in PostgreSQL, and visualizing live OEE metrics. Supports multi-line, multi-shift configurations with automated downtime classification.",
    tags: ["Next.js", "PostgreSQL", "MQTT", "Chart.js", "Node.js"],
    status: "Production",
    year: "2024",
    metrics: "99.2% uptime · 12 production lines",
  },
  {
    title: "Production Plan System",
    description:
      "Smart production scheduling and capacity planning tool for automotive parts manufacturing",
    longDesc:
      "Drag-and-drop Gantt-based scheduler with constraint solving, integrates with ERP via REST API. Features real-time capacity heatmaps, change logging, and automatic conflict detection across work centers.",
    tags: ["React", "TypeScript", "Express", "PostgreSQL", "Prisma"],
    status: "Production",
    year: "2024",
    metrics: "30% planning time reduction",
  },
  {
    title: "Water Monitoring System",
    description:
      "IoT-based water quality & consumption monitoring platform for industrial facilities",
    longDesc:
      "End-to-end IoT platform collecting pH, turbidity, flow rate, and pressure sensor data. Provides threshold alerting via LINE Notify, historical trend analysis, and compliance reporting for regulatory requirements.",
    tags: ["Next.js", "IoT", "MQTT", "TimescaleDB", "LINE API"],
    status: "Beta",
    year: "2023",
    metrics: "8 monitoring points · 15min intervals",
  },
];

const statusColors: Record<string, string> = {
  Production:
    "bg-[#6ee7b7]/10 text-[#6ee7b7] border-[#6ee7b7]/30",
  Beta: "bg-blue-500/10 text-blue-400 border-blue-400/30",
  Maintenance: "bg-amber-500/10 text-amber-400 border-amber-400/30",
};

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-32 px-6 bg-[#0d0d14]" ref={sectionRef}>
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="animate-on-scroll mb-16">
          <p className="font-mono text-[#6ee7b7] text-sm mb-3">03 / projects</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#e8e8f0]">
            Selected Work
          </h2>
        </div>

        <div className="space-y-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="animate-on-scroll border border-[#1e1e2e] rounded-xl bg-[#111118] hover:border-[#6ee7b7]/20 transition-all duration-500 overflow-hidden cursor-pointer group"
              style={{ transitionDelay: `${i * 80}ms` }}
              onClick={() =>
                setActiveIndex(activeIndex === i ? null : i)
              }
            >
              {/* Card main row */}
              <div className="p-6 flex flex-col md:flex-row md:items-center gap-4">
                {/* Index */}
                <span className="font-mono text-4xl font-bold text-[#1e1e2e] group-hover:text-[#6ee7b7]/20 transition-colors w-16 shrink-0 select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Main content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-[#e8e8f0] group-hover:text-[#6ee7b7] transition-colors">
                      {project.title}
                    </h3>
                    <span
                      className={`text-xs font-mono px-2.5 py-1 rounded-full border ${statusColors[project.status]}`}
                    >
                      {project.status}
                    </span>
                    <span className="text-xs font-mono text-[#8888a0]">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-[#8888a0] text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 md:max-w-[240px]">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2 py-1 bg-[#16161f] border border-[#1e1e2e] text-[#8888a0] rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Expand arrow */}
                <div
                  className={`text-[#8888a0] transition-transform duration-300 shrink-0 ${
                    activeIndex === i ? "rotate-180" : ""
                  }`}
                >
                  ↓
                </div>
              </div>

              {/* Expanded content */}
              {activeIndex === i && (
                <div className="px-6 pb-6 border-t border-[#1e1e2e]">
                  <div className="pt-5 grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-[#8888a0] leading-relaxed mb-4">
                        {project.longDesc}
                      </p>
                      {project.metrics && (
                        <p className="text-xs font-mono text-[#6ee7b7] bg-[#6ee7b7]/5 border border-[#6ee7b7]/20 px-3 py-2 rounded">
                          ◆ {project.metrics}
                        </p>
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-mono text-[#8888a0] mb-3">
                        Full stack:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-mono px-2.5 py-1.5 bg-[#0a0a0f] border border-[#1e1e2e] text-[#e8e8f0] rounded hover:border-[#6ee7b7]/40 transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
