import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-[#e8e8f0]">
      <Navbar />
      <Hero />
      {/* About strip */}
      <section id="about" className="py-12 px-6 border-y border-[#1e1e2e]">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { value: "5+", label: "Years Experience" },
              { value: "20+", label: "Projects Delivered" },
              { value: "99%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl font-bold gradient-text mb-1">
                  {stat.value}
                </p>
                <p className="text-sm font-mono text-[#8888a0]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
