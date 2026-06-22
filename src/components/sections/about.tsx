"use client";

import { motion } from "framer-motion";
import { GraduationCap, Languages, Sparkles, Target } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { additionalInfo, education, summary } from "@/data/resume";

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About Me"
          title="The Story Behind the Data"
          description="A quick look at my background, education, and what drives me as an analyst."
        />

        <div className="grid gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="glass gradient-border rounded-2xl p-8"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-blue-500/10 p-2.5 text-blue-400">
                <Target size={20} />
              </div>
              <h3 className="text-lg font-semibold text-white">Career Objective</h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 sm:text-base">{summary}</p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-white/5 p-4">
                <div className="flex items-center gap-2 text-purple-300">
                  <Languages size={16} />
                  <span className="text-xs font-semibold uppercase tracking-wide">Languages</span>
                </div>
                <p className="mt-2 text-sm text-slate-300">
                  {additionalInfo.languages.join(" · ")}
                </p>
              </div>
              <div className="rounded-xl bg-white/5 p-4">
                <div className="flex items-center gap-2 text-cyan-300">
                  <Sparkles size={16} />
                  <span className="text-xs font-semibold uppercase tracking-wide">Strengths</span>
                </div>
                <p className="mt-2 text-sm text-slate-300">
                  {additionalInfo.strengths.join(" · ")}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="glass gradient-border rounded-2xl p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-purple-500/10 p-2.5 text-purple-400">
                <GraduationCap size={20} />
              </div>
              <h3 className="text-lg font-semibold text-white">Education Timeline</h3>
            </div>

            <div className="relative space-y-8 pl-6">
              <div className="absolute left-[7px] top-1 bottom-1 w-px bg-gradient-to-b from-blue-500 via-cyan-500 to-purple-500" />
              {education.map((edu, i) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="relative"
                >
                  <span className="absolute -left-6 top-1 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
                  <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">
                    {edu.period}
                  </p>
                  <h4 className="mt-1 text-sm font-semibold text-white sm:text-base">
                    {edu.degree}
                  </h4>
                  <p className="text-sm text-slate-400">{edu.institution}</p>
                  <p className="text-xs text-slate-500">{edu.meta}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
