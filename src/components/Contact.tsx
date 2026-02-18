"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/kunal021",
    icon: Github,
    hoverStyle: { background: "#1f2328", borderColor: "#30363d", color: "#fff" },
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kunal-singh-4573b3217/",
    icon: Linkedin,
    hoverStyle: { background: "#0a66c2", borderColor: "#0a66c2", color: "#fff" },
  },
  {
    label: "Twitter",
    href: "https://x.com/lemonade_eez",
    icon: Twitter,
    hoverStyle: { background: "#1d9bf0", borderColor: "#1d9bf0", color: "#fff" },
  },
  {
    label: "Email",
    href: "mailto:ks820177@gmail.com",
    icon: Mail,
    hoverStyle: { background: "#d97706", borderColor: "#d97706", color: "#fff" },
  },
];

function Contact() {
  return (
    <section className="py-14 px-4 md:px-8 pb-24" id="contact">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-8" style={{ background: "linear-gradient(to right, #d97706, #c85c3c)" }} />
          <span className="text-sm font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-widest">
            Contact
          </span>
        </div>

        <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Let&apos;s{" "}
          <span className="gradient-text">work together</span>
        </h2>

        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
          I&apos;m currently looking for Software Engineer opportunities. Whether
          you have a project in mind, a question, or just want to say hi — my
          inbox is always open!
        </p>

        {/* CTA */}
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mb-10">
          <a
            href="mailto:ks820177@gmail.com"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-3 px-8 py-4 rounded-2xl text-white font-bold text-base sm:text-lg transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #d97706, #c85c3c)",
              boxShadow: "0 8px 30px rgba(217,119,6,0.25)",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 12px 40px rgba(217,119,6,0.4)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 30px rgba(217,119,6,0.25)")}
          >
            Say Hello <ArrowUpRight className="h-5 w-5" />
          </a>
        </motion.div>

        {/* Social links */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
          {socials.map((social, i) => {
            const Icon = social.icon;
            return (
              <motion.div
                key={social.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-card text-muted-foreground font-semibold text-sm transition-all duration-300"
                  onMouseEnter={(e) => {
                    Object.assign((e.currentTarget as HTMLAnchorElement).style, social.hoverStyle);
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "";
                    el.style.borderColor = "";
                    el.style.color = "";
                  }}
                >
                  <Icon className="h-4 w-4" />
                  {social.label}
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>
            Designed & Built by{" "}
            <span className="gradient-text font-semibold">Kunal Singh</span>
          </p>
          <p>© {new Date().getFullYear()} · All rights reserved</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
