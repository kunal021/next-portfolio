"use client";

import { MapPin, Code2, Layers, GraduationCap } from "lucide-react";

const stats = [
  { label: "Years of Experience", value: "2+" },
  { label: "Projects Built",      value: "10+" },
  { label: "Technologies",        value: "15+" },
  { label: "CGPA",                value: "8.96" },
];

function AboutMe() {
  return (
    <section className="py-14 px-4 md:px-8" id="about">
      <div className="max-w-4xl mx-auto">

        {/* Section label */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-8" style={{ background: "linear-gradient(to right, #d97706, #c85c3c)" }} />
          <span className="text-sm font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-widest">
            About Me
          </span>
        </div>

        <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-8">
          Passionate about{" "}
          <span className="gradient-text">building things</span>
        </h2>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-xl text-center bg-card border border-border hover:border-amber-500/40 hover:shadow-lg transition-all duration-300 hover:scale-105"
              style={{ ["--tw-shadow" as string]: "0 8px 24px rgba(217,119,6,0.08)" }}
            >
              <div className="text-3xl font-black gradient-text">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1 font-medium leading-snug">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Text content */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground text-sm">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
              Ahmedabad, India
            </span>
            <span className="text-border hidden sm:inline">·</span>
            <span className="flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
              GTU — B.E. Computer Engineering, 8.96 CGPA
            </span>
          </div>

          <p className="text-lg font-semibold text-foreground">
            Hey there! 👋 I&apos;m Kunal, a Full Stack Developer who loves
            crafting fast, scalable, and beautiful web applications.
          </p>

          <p className="text-muted-foreground leading-relaxed">
            I&apos;m a Computer Engineering graduate from Gujarat Technological
            University with a CGPA of 8.96. I specialize in building end-to-end
            web solutions — from pixel-perfect UIs to robust backend systems.
          </p>

          <p className="text-muted-foreground leading-relaxed">
            I&apos;ve worked on real-time systems using WebSockets, built admin
            dashboards from scratch, and developed workforce management systems.
            I&apos;m passionate about clean code, great UX, and continuous learning.
          </p>

          {/* Tech highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
            <div className="flex items-start gap-3 p-4 rounded-xl border border-border/50 bg-card">
              <div className="mt-0.5 p-1.5 rounded-lg bg-amber-500/10 flex-shrink-0">
                <Code2 className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p className="font-semibold text-sm mb-1">Languages & Frameworks</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  JavaScript, TypeScript, Python · React, Next.js, Node.js, Express
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl border border-border/50 bg-card">
              <div className="mt-0.5 p-1.5 rounded-lg flex-shrink-0" style={{ background: "rgba(200,92,60,0.08)" }}>
                <Layers className="h-4 w-4" style={{ color: "#c85c3c" }} />
              </div>
              <div>
                <p className="font-semibold text-sm mb-1">Databases & Tools</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  MongoDB, PostgreSQL, Supabase · Git, Docker, REST APIs, Redux
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutMe;
