"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

const links = [
  {
    href: "https://github.com/kunal021",
    icon: Github,
    label: "GitHub",
    hoverColor: "#24292e",
    darkHoverColor: "#e6edf3",
  },
  {
    href: "https://www.linkedin.com/in/kunal-singh-4573b3217/",
    icon: Linkedin,
    label: "LinkedIn",
    hoverColor: "#0a66c2",
    darkHoverColor: "#0a66c2",
  },
  {
    href: "https://x.com/lemonade_eez",
    icon: Twitter,
    label: "Twitter / X",
    hoverColor: "#000000",
    darkHoverColor: "#e7e9ea",
  },
  {
    href: "mailto:ks820177@gmail.com",
    icon: Mail,
    label: "Email",
    hoverColor: "#d97706",
    darkHoverColor: "#f59e0b",
  },
];

function Social() {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.6 }}
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[100] w-max max-w-[calc(100vw-2rem)] hidden sm:block"
    >
      <div
        className="flex items-center gap-0 sm:gap-0.5 px-1.5 sm:px-2 py-1.5 sm:py-2 rounded-2xl border border-border/60 bg-background/80 backdrop-blur-xl overflow-hidden"
        style={{
          boxShadow:
            "0 4px 24px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.6)",
        }}
      >
        {links.map((link, i) => {
          const Icon = link.icon;
          return (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.07, duration: 0.4 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.9 }}
            >
              <Link
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="group relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl text-muted-foreground/60 hover:text-foreground hover:bg-secondary/80 transition-all duration-200"
              >
                <Icon className="h-[15px] w-[15px] sm:h-[17px] sm:w-[17px] transition-all duration-200 group-hover:scale-110" />
                {/* Tooltip */}
                <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-foreground text-background text-[10px] font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                  {link.label}
                </span>
              </Link>
            </motion.div>
          );
        })}

        {/* Divider + theme hint dot */}
        <div className="w-px h-4 bg-border/60 mx-0.5 sm:mx-1" />
        <div className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
        </div>
      </div>
    </motion.div>
  );
}

export default Social;
