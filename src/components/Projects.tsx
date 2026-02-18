/* eslint-disable @next/next/no-img-element */
"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight, Github, Star } from "lucide-react";
import projectData from "@/data/projectData";

const featuredIds = [8, 7];

function ProjectCard({ project, index, featured }: { project: (typeof projectData)[0]; index: number; featured?: boolean }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl overflow-hidden group cursor-pointer bg-card border border-border hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-2"
      style={{ boxShadow: hovered ? "0 20px 40px rgba(217,119,6,0.08)" : "none" }}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-40 sm:h-48">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

        {featured && (
          <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full backdrop-blur-sm text-white text-xs font-semibold"
            style={{ background: "rgba(217,119,6,0.85)" }}>
            <Star className="h-3 w-3 fill-current" />
            Featured
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          className="absolute inset-0 flex items-center justify-center gap-4 bg-background/60 backdrop-blur-sm"
        >
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-semibold transition-opacity"
            style={{ background: "#d97706" }}
          >
            Live <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border text-foreground text-sm font-semibold hover:bg-secondary transition-colors"
          >
            GitHub <Github className="h-4 w-4" />
          </a>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold mb-2 group-hover:gradient-text transition-all duration-300">
          {project.name}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {project.description}
        </p>
        <div className="flex items-center gap-2 flex-wrap">
          {project.technology.map((tech) => (
            <img
              key={tech}
              src={tech}
              alt={tech}
              className="h-6 w-6 object-contain opacity-75 hover:opacity-100 hover:scale-110 transition-all duration-200"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export const Projects = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedProjects = showAll ? projectData : projectData.slice(0, 6);

  return (
    <section className="py-14 px-4 md:px-8" id="projects">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-8" style={{ background: "linear-gradient(to right, #d97706, #c85c3c)" }} />
          <span className="text-sm font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-widest">
            Projects
          </span>
        </div>

        <div className="mb-10">
          <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-3">
            Things I&apos;ve{" "}
            <span className="gradient-text">built</span>
          </h2>
          <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
            A collection of projects ranging from real-time social platforms to
            developer tools and full-stack applications.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {displayedProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              featured={featuredIds.includes(project.id)}
            />
          ))}
        </div>

        {!showAll && projectData.length > 6 && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setShowAll(true)}
              className="px-8 py-3 rounded-full border text-sm font-semibold transition-all duration-300"
              style={{
                borderColor: "rgba(217,119,6,0.3)",
                background: "rgba(217,119,6,0.08)",
                color: "#b45309",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(217,119,6,0.15)";
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(217,119,6,0.5)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(217,119,6,0.08)";
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(217,119,6,0.3)";
              }}
            >
              Show all {projectData.length} projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
