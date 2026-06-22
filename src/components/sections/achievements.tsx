"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { achievements, stats } from "@/data/resume";

export function Achievements() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Achievements"
          title="Milestones Along the Way"
          description="Key accomplishments from training and academic projects."
        />

        <div className="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl px-4 py-6 text-center">
              <div className="text-3xl font-bold text-white">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-xs text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass gradient-border glow-on-hover rounded-2xl p-6"
            >
              <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-3 text-cyan-300">
                <Trophy size={20} />
              </div>
              <h3 className="font-semibold text-white">{a.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{a.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
