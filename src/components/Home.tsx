"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Button from "@/components/Button";
import hackerEffect from "@/utils/hackerEffect";
import { motion } from "framer-motion";

gsap.registerPlugin(useGSAP);

const roles = [
  "Full Stack Developer",
  "React & Next.js Expert",
  "Node.js Engineer",
  "Problem Solver",
];

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();
      tl.from(heroRef.current, {
        opacity: 0,
        duration: 1.8,
        filter: "blur(20px)",
        ease: "power3.out",
      });
    },
    { scope: heroRef }
  );

  useEffect(() => {
    setTimeout(() => {
      const h1Element = document.querySelector("#hacker");
      if (h1Element) hackerEffect({ target: h1Element });
    }, 1500);

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const typeWriter = () => {
      const currentRole = roles[roleIndex];
      if (!roleRef.current) return;
      if (!isDeleting) {
        roleRef.current.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentRole.length) {
          isDeleting = true;
          timeout = setTimeout(typeWriter, 2000);
          return;
        }
      } else {
        roleRef.current.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      timeout = setTimeout(typeWriter, isDeleting ? 40 : 80);
    };

    const startTimeout = setTimeout(typeWriter, 2200);
    return () => {
      clearTimeout(startTimeout);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div
      ref={heroRef}
      className="relative flex flex-col justify-center items-center min-h-screen px-4 overflow-hidden"
      id="home"
    >
      {/* Warm background orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-400/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-sienna-400/8 rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(200,92,60,0.07) 0%, transparent 70%)" }}
      />

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mb-6 flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/25 bg-amber-500/8 text-amber-700 dark:text-amber-400 text-sm font-medium"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
        </span>
        Available for opportunities
      </motion.div>

      {/* Name */}
      <h1
        data-value="KUNAL SINGH"
        onMouseOver={hackerEffect}
        className="section-heading text-4xl sm:text-6xl lg:text-8xl font-black text-center mb-4 tracking-tight"
        id="hacker"
      >
        KUNAL SINGH
      </h1>

      {/* Role typewriter */}
      <div className="h-9 flex items-center justify-center mb-6">
        <p className="text-lg sm:text-2xl font-semibold text-center">
          <span className="gradient-text">
            <span ref={roleRef}>Full Stack Developer</span>
            <span className="animate-pulse ml-0.5 text-amber-500">|</span>
          </span>
        </p>
      </div>

      {/* Summary */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="max-w-xl text-center text-muted-foreground text-sm sm:text-base leading-relaxed mb-8 px-2"
      >
        Skilled in JavaScript, TypeScript, React, Next.js & Node.js. Building
        scalable web apps, real-time systems, and admin dashboards with clean,
        performant code.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="flex flex-col sm:flex-row gap-3 justify-center items-center w-full px-4 sm:px-0 sm:w-auto"
      >
        <Button />
        <a
          href="#projects"
          className="w-full sm:w-auto text-center px-6 py-3 rounded-2xl border-2 border-dashed border-foreground/25 font-semibold text-sm uppercase transition-all duration-300 hover:translate-x-[-4px] hover:translate-y-[-4px] hover:rounded-md hover:shadow-[4px_4px_0px_#d97706] hover:border-amber-600 active:translate-x-0 active:translate-y-0 active:rounded-2xl active:shadow-none"
        >
          View Projects
        </a>
      </motion.div>


    </div>
  );
}

export default Home;
