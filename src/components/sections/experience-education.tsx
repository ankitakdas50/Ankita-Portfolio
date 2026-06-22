"use client";

import { motion } from "framer-motion";
import { Cpu, Radio } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { academicProjects, education } from "@/data/resume";

const projectIcons = [Cpu, Radio];

export function ExperienceEducation() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Experience & Education"
          title="Academic Journey & Applied Projects"
          description="Formal education paired with engineering projects that built my problem-solving foundation."
        />

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="relative space-y-8 pl-6">
            <div className="absolute left-[7px] top-1 bottom-1 w-px bg-gradient-to-b from-blue-500 via-cyan-500 to-purple-500" />
            {education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass relative rounded-xl p-5"
              >
                <span className="absolute -left-[29px] top-6 h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">
                  {edu.period}
                </p>
                <h4 className="mt-1 font-semibold text-white">{edu.degree}</h4>
                <p className="text-sm text-slate-400">{edu.institution}</p>
                <p className="text-xs text-slate-500">{edu.meta}</p>
              </motion.div>
            ))}
          </div>

          <div className="space-y-6">
            {academicProjects.map((proj, i) => {
              const Icon = projectIcons[i % projectIcons.length];
              return (
                <motion.div
                  key={proj.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass gradient-border glow-on-hover rounded-2xl p-6"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <div className="rounded-xl bg-purple-500/10 p-2.5 text-purple-300">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{proj.title}</h4>
                      <p className="text-xs text-cyan-300">{proj.tag}</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-400">{proj.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
