"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { certifications } from "@/data/resume";

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Certifications"
          title="Training & Certifications"
          description="Structured, applied training that built my core data analytics foundation."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass gradient-border glow-on-hover rounded-2xl p-6"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="rounded-xl bg-gradient-to-br from-yellow-500/20 to-orange-500/10 p-3 text-yellow-300">
                  <Award size={22} />
                </div>
                <a
                  href={cert.link}
                  className="flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-cyan-200"
                >
                  Verify <ExternalLink size={13} />
                </a>
              </div>
              <h3 className="font-semibold text-white">{cert.title}</h3>
              <p className="mt-1 text-sm text-purple-300">{cert.issuer}</p>
              <p className="mt-3 text-sm text-slate-400">{cert.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
