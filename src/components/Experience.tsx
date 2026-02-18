"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    id: 1,
    role: "Full Stack Developer Intern",
    company: "Electrify Services",
    period: "Feb 2025 – Aug 2025",
    location: "Ahmedabad, India",
    type: "Internship",
    dotColor: "#d97706",
    highlights: [
      "Developed automation scripts (PowerShell, batch) to streamline startup of frontend and backend services",
      "Implemented row-level data locking with WebSockets in both frontend and backend, ensuring consistency during concurrent access",
      "Designed and built a Remote Device Management Dashboard from scratch — created building, client, user, and device entities with real-time communication and RBAC",
      "Created a Workforce Management System (WMS) from scratch — full-stack implementation of departments, task categories, projects, employee leave management, and role/permission mapping",
    ],
    tech: ["React.js", "Node.js", "WebSockets", "PostgreSQL", "RBAC"],
  },
  {
    id: 2,
    role: "Frontend Developer",
    company: "Pankaj Joshi Career Institute",
    period: "Apr 2024 – Sep 2024",
    location: "Remote",
    type: "Freelance",
    dotColor: "#c85c3c",
    highlights: [
      "Developed an admin dashboard using React.js, Redux Toolkit, and Tailwind CSS for 3,000+ students",
      "Integrated TipTap rich editor and dynamic content management supporting 7+ resource types",
      "Improved admin content management efficiency by reducing manual workload by 40% through automation and clean UI",
    ],
    tech: ["React.js", "Redux Toolkit", "Tailwind CSS", "TipTap"],
  },
  {
    id: 3,
    role: "Web Developer Intern",
    company: "CSRBOX",
    period: "Feb 2023 – May 2023",
    location: "Remote",
    type: "Internship",
    dotColor: "#b45309",
    highlights: [
      "Developed responsive UI components using React.js and improved page load speed and UX by 25%",
      "Applied React Hooks and DOM APIs to enhance interactivity and frontend performance",
      "Collaborated in an agile environment to deliver weekly UI updates across two platforms",
    ],
    tech: ["React.js", "JavaScript", "CSS", "Agile"],
  },
];

function ExperienceCard({ exp, index }: { exp: (typeof experiences)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.1 }}
      className="relative pl-7 pb-8 last:pb-0"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-1 flex items-center justify-center">
        <div className="w-4 h-4 rounded-full shadow-lg" style={{ background: exp.dotColor }} />
        <div className="absolute w-8 h-8 rounded-full opacity-20 animate-pulse" style={{ background: exp.dotColor }} />
      </div>

      {/* Card */}
      <div className="rounded-2xl p-4 sm:p-6 bg-card border border-border hover:border-amber-500/40 hover:shadow-lg transition-all duration-300 group"
        style={{ transition: "border-color 0.3s, box-shadow 0.3s" }}
      >
        {/* Header */}
        <div className="mb-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="text-base sm:text-lg font-bold text-foreground">{exp.role}</h3>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>{exp.period}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                <span>{exp.location}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-1.5">
            <Briefcase className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            <span className="text-sm font-semibold text-amber-700 dark:text-amber-400">{exp.company}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
              {exp.type}
            </span>
          </div>
        </div>

        {/* Highlights */}
        <ul className="space-y-2 mb-4">
          {exp.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: exp.dotColor }} />
              {h}
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {exp.tech.map((t) => (
            <span key={t} className="tech-tag">{t}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Experience() {
  return (
    <section className="py-14 px-4 md:px-8" id="experience">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-8" style={{ background: "linear-gradient(to right, #d97706, #c85c3c)" }} />
          <span className="text-sm font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-widest">
            Experience
          </span>
        </div>

        <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-8">
          Where I&apos;ve{" "}
          <span className="gradient-text">worked</span>
        </h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[7px] top-2 bottom-0 w-0.5"
            style={{ background: "linear-gradient(to bottom, #d97706, #c85c3c, transparent)" }} />
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
