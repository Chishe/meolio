"use client";

import { useEffect, useRef } from "react";

interface Skill {
  category: string;
  items: { name: string; level: number }[];
  icon: string;
}

const skills: Skill[] = [
  {
    category: "Frontend",
    icon: "◈",
    items: [
      { name: "Next.js / React", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 92 },
      { name: "React Query", level: 85 },
    ],
  },
  {
    category: "Backend",
    icon: "◉",
    items: [
      { name: "Node.js / Express", level: 88 },
      { name: "REST API Design", level: 90 },
      { name: "PostgreSQL", level: 87 },
      { name: "Prisma ORM", level: 85 },
    ],
  },
  {
    category: "DevOps & Tools",
    icon: "◎",
    items: [
      { name: "Vercel / Netlify", level: 90 },
      { name: "Docker", level: 75 },
      { name: "Git / GitHub", level: 95 },
      { name: "CI/CD Pipelines", level: 80 },
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);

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
    <section id="skills" className="py-32 px-6" ref={sectionRef}>
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="animate-on-scroll mb-16">
          <p className="font-mono text-[#6ee7b7] text-sm mb-3">02 / skills</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#e8e8f0]">
            Technical Stack
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <div
              key={skill.category}
              className="animate-on-scroll p-6 rounded-xl border border-[#1e1e2e] bg-[#111118] hover:border-[#6ee7b7]/30 transition-all duration-500 group"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl text-[#6ee7b7]">{skill.icon}</span>
                <h3 className="text-lg font-semibold text-[#e8e8f0]">
                  {skill.category}
                </h3>
              </div>

              {/* Skill bars */}
              <div className="space-y-4">
                {skill.items.map((item) => (
                  <div key={item.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-[#8888a0] group-hover:text-[#e8e8f0] transition-colors">
                        {item.name}
                      </span>
                      <span className="text-xs font-mono text-[#6ee7b7]">
                        {item.level}%
                      </span>
                    </div>
                    <div className="h-[2px] bg-[#1e1e2e] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#6ee7b7] to-[#3b82f6] rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${item.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Extra tech badges */}
        <div className="animate-on-scroll mt-12">
          <p className="text-sm text-[#8888a0] font-mono mb-4">
            Also working with:
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "Redis",
              "MongoDB",
              "GraphQL",
              "Zustand",
              "Framer Motion",
              "Chart.js",
              "MQTT",
              "OPC-UA",
              "AWS",
              "Nginx",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs font-mono rounded border border-[#1e1e2e] text-[#8888a0] hover:border-[#6ee7b7]/50 hover:text-[#6ee7b7] transition-all duration-300 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
