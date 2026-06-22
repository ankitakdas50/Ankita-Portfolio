"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { heroLines, personal, stats } from "@/data/resume";

const ParticleField = dynamic(
  () => import("@/components/three/particle-field").then((m) => m.ParticleField),
  { ssr: false }
);

function TypingText() {
  const [lineIndex, setLineIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = heroLines[lineIndex];
    const speed = deleting ? 35 : 55;

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (text.length < current.length) {
          setText(current.slice(0, text.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 1400);
        }
      } else {
        if (text.length > 0) {
          setText(text.slice(0, -1));
        } else {
          setDeleting(false);
          setLineIndex((i) => (i + 1) % heroLines.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, lineIndex]);

  return (
    <span className="gradient-text">
      {text}
      <span className="ml-1 inline-block w-[2px] animate-pulse bg-cyan-400 align-middle h-6" />
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-grid pt-28 pb-20"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.25),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(139,92,246,0.22),transparent_45%)]" />
      <ParticleField />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-cyan-300"
          >
            <Sparkles size={14} /> Open to Data Analyst opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Hi, I&apos;m {personal.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 min-h-[2.5rem] text-xl font-semibold sm:text-2xl md:text-3xl"
          >
            <TypingText />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl text-balance text-base text-slate-400 sm:text-lg"
          >
            Aspiring Data Analyst skilled in SQL, Power BI, and Advanced Excel - turning raw,
            messy datasets into clear dashboards and decisions stakeholders can act on.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Button asChild>
              <a href={personal.resumeFile} download>
                <Download size={17} /> Download Resume
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="#contact">
                Contact Me <ArrowRight size={17} />
              </a>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80"
        >
          <div className="gradient-border glass absolute inset-0 rounded-full" />
          <div className="absolute inset-3 rounded-full bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-purple-500/20" />
          <div className="relative flex h-[88%] w-[88%] items-center justify-center rounded-full bg-[#111827] text-6xl font-bold text-white ring-1 ring-white/10">
            AD
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute -left-6 top-4 rounded-xl px-3 py-2 text-xs font-semibold text-cyan-300 shadow-lg"
          >
            SQL · Power BI
          </motion.div>
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute -right-4 bottom-6 rounded-xl px-3 py-2 text-xs font-semibold text-purple-300 shadow-lg"
          >
            Advanced Excel
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="relative z-10 mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-4 px-6 sm:grid-cols-4"
      >
        {stats.map((s) => (
          <div key={s.label} className="glass gradient-border rounded-2xl px-4 py-6 text-center">
            <div className="text-3xl font-bold text-white sm:text-4xl">
              <AnimatedCounter value={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
