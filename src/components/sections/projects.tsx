"use client";

import { useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Github, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/resume";

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(`rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(0)`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setTransform("rotateY(0deg) rotateX(0deg)")}
      style={{ transform, transition: "transform 0.25s ease" }}
      className="glass gradient-border rounded-2xl p-7 [transform-style:preserve-3d]"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-cyan-300 ring-1 ring-white/10">
          {project.tag}
        </span>
        <div className="flex gap-3 text-slate-400">
          <a href={project.github ?? "#"} aria-label="GitHub" className="hover:text-white">
            <Github size={17} />
          </a>
          <a href={project.demo ?? "#"} aria-label="Live demo" className="hover:text-white">
            <ExternalLink size={17} />
          </a>
        </div>
      </div>

      <h3 className="text-xl font-bold text-white">{project.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.overview}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-purple-300">Problem</p>
          <p className="mt-1 text-sm text-slate-400">{project.problem}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-purple-300">Dataset</p>
          <p className="mt-1 text-sm text-slate-400">{project.dataset}</p>
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-cyan-300">Process</p>
        <ul className="space-y-1.5">
          {project.process.map((step) => (
            <li key={step} className="flex items-start gap-2 text-sm text-slate-400">
              <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-cyan-400" />
              {step}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-300">
          Key Insights
        </p>
        <ul className="space-y-1.5">
          {project.insights.map((insight) => (
            <li key={insight} className="flex items-start gap-2 text-sm text-slate-400">
              <TrendingUp size={15} className="mt-0.5 shrink-0 text-blue-400" />
              {insight}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 rounded-xl bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-purple-500/10 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-white">Business Impact</p>
        <p className="mt-1 text-sm text-slate-300">{project.impact}</p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.toolsUsed.map((tool) => (
          <span
            key={tool}
            className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 ring-1 ring-white/10"
          >
            {tool}
          </span>
        ))}
      </div>

      <div className="mt-6 aspect-video overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#0f172a] to-[#1e1b4b]">
        <div className="flex h-full items-center justify-center text-xs font-medium text-slate-500">
          Dashboard / Screenshot Preview
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Case Studies in Data"
          description="Hands-on training projects transformed into full analyst case studies - problem, process, and impact."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
