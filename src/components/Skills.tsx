"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import data from "@/data/skillData";

const categories = [
  { label: "Languages",  ids: [0, 1, 2, 6],       accent: "#d97706" },
  { label: "Frameworks", ids: [3, 4, 10, 7, 8],    accent: "#c85c3c" },
  { label: "Databases",  ids: [9, 11, 13, 12],      accent: "#b45309" },
  { label: "Tools",      ids: [5, 14],              accent: "#92400e" },
];

function SkillItem({ skill, index }: { skill: (typeof data)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ scale: 1.1, y: -4 }}
      className="flex flex-col items-center gap-1.5 p-3 sm:p-4 rounded-xl border border-border/50 bg-card hover:border-amber-500/30 transition-all duration-300 cursor-default group"
      style={{ ["--hover-shadow" as string]: "0 8px 20px rgba(217,119,6,0.08)" }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 8px 20px rgba(217,119,6,0.08)")}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
    >
      <Image
        src={skill.image96}
        alt={skill.name}
        width={40}
        height={40}
        className="object-contain group-hover:scale-110 transition-transform duration-300"
      />
      <span className="text-xs font-semibold text-muted-foreground group-hover:text-foreground transition-colors duration-300 text-center">
        {skill.name}
      </span>
    </motion.div>
  );
}

function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-14 px-4 md:px-8" id="skills" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-8" style={{ background: "linear-gradient(to right, #d97706, #c85c3c)" }} />
          <span className="text-sm font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-widest">
            Skills
          </span>
        </div>

        <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-8">
          My{" "}
          <span className="gradient-text">tech stack</span>
        </h2>

        <div className="flex flex-col gap-10">
          {categories.map((cat, ci) => {
            const skills = data.filter((s) => cat.ids.includes(s.id));
            return (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: ci * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-1 w-6 rounded-full" style={{ background: cat.accent }} />
                  <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
                    {cat.label}
                  </span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-2 sm:gap-3">
                  {skills.map((skill, si) => (
                    <SkillItem key={skill.id} skill={skill} index={si} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Coursework */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 p-4 sm:p-6 rounded-2xl border border-border/50 bg-card"
        >
          <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">
            Coursework
          </h3>
          <div className="flex flex-wrap gap-2">
            {[
              "Data Structures & Algorithms",
              "Operating Systems",
              "Computer Networks",
              "Object-Oriented Programming",
              "Database Management Systems",
            ].map((course) => (
              <span key={course} className="tech-tag">{course}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
