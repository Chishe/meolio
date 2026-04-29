"use client";

import { useEffect, useRef, useState } from "react";

interface ContactItem {
  label: string;
  value: string;
  href: string;
  icon: string;
}

const contactItems: ContactItem[] = [
  {
    label: "Email",
    value: "dev@example.com",
    href: "mailto:dev@example.com",
    icon: "✉",
  },
  {
    label: "GitHub",
    value: "github.com/yourhandle",
    href: "https://github.com/yourhandle",
    icon: "◈",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/yourhandle",
    href: "https://linkedin.com/in/yourhandle",
    icon: "◉",
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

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

  const copyEmail = () => {
    navigator.clipboard.writeText("dev@example.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-32 px-6" ref={sectionRef}>
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="animate-on-scroll mb-16">
          <p className="font-mono text-[#6ee7b7] text-sm mb-3">04 / contact</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#e8e8f0]">
            Let&apos;s Build
            <br />
            <span className="gradient-text">Something Together</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left: message */}
          <div className="animate-on-scroll">
            <p className="text-[#8888a0] text-lg leading-relaxed mb-8">
              I&apos;m open to freelance projects, full-time roles, and
              consulting. Especially interested in industrial automation,
              manufacturing systems, and data-intensive web applications.
            </p>

            {/* Availability indicator */}
            <div className="flex items-center gap-3 p-4 rounded-xl border border-[#6ee7b7]/20 bg-[#6ee7b7]/5 mb-8">
              <span className="w-3 h-3 rounded-full bg-[#6ee7b7] animate-pulse shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#e8e8f0]">
                  Available for new projects
                </p>
                <p className="text-xs text-[#8888a0] font-mono">
                  Response within 24 hours
                </p>
              </div>
            </div>

            {/* Quick copy email */}
            <button
              onClick={copyEmail}
              className="group flex items-center gap-3 text-sm font-mono text-[#8888a0] hover:text-[#6ee7b7] transition-colors"
            >
              <span className="text-[#6ee7b7]">$</span>
              <span>echo &quot;dev@example.com&quot;</span>
              <span className="text-xs px-2 py-0.5 rounded border border-[#1e1e2e] group-hover:border-[#6ee7b7]/40 transition-colors">
                {copied ? "copied!" : "copy"}
              </span>
            </button>
          </div>

          {/* Right: contact cards */}
          <div className="animate-on-scroll space-y-4">
            {contactItems.map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="flex items-center gap-4 p-4 rounded-xl border border-[#1e1e2e] bg-[#111118] hover:border-[#6ee7b7]/30 hover:bg-[#6ee7b7]/5 transition-all duration-300 group"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <span className="text-xl text-[#6ee7b7] w-8 text-center">
                  {item.icon}
                </span>
                <div>
                  <p className="text-xs font-mono text-[#8888a0] mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-sm text-[#e8e8f0] group-hover:text-[#6ee7b7] transition-colors">
                    {item.value}
                  </p>
                </div>
                <span className="ml-auto text-[#8888a0] group-hover:text-[#6ee7b7] transition-all group-hover:translate-x-1">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="animate-on-scroll mt-20 pt-8 border-t border-[#1e1e2e] flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-[#8888a0]">
          <span>© 2025 — Built with Next.js + Tailwind</span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6ee7b7]" />
            Deployed on Vercel
          </span>
        </div>
      </div>
    </section>
  );
}
