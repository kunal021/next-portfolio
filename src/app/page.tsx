"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Home from "@/components/Home";
import AboutMe from "@/components/AboutMe";
import Experience from "@/components/Experience";
import { Projects } from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

const SectionWrapper = ({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay }}
    >
      {children}
    </motion.div>
  );
};

function App() {
  return (
    <div className="relative">
      <Home />
      <SectionWrapper>
        <AboutMe />
      </SectionWrapper>
      <SectionWrapper delay={0.1}>
        <Experience />
      </SectionWrapper>
      <SectionWrapper delay={0.1}>
        <Projects />
      </SectionWrapper>
      <SectionWrapper delay={0.1}>
        <Skills />
      </SectionWrapper>
      <SectionWrapper delay={0.1}>
        <Contact />
      </SectionWrapper>
    </div>
  );
}

export default App;
