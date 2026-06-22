"use client";

import { motion } from "framer-motion";
import { BarChart3, Database, FileSpreadsheet, LayoutDashboard } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { dashboards } from "@/data/resume";

const icons = [LayoutDashboard, BarChart3, Database, FileSpreadsheet];

function MiniBars() {
  const bars = [40, 70, 55, 90, 65, 80, 45];
  return (
    <div className="flex h-24 items-end gap-2">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          whileInView={{ height: `${h}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.06 }}
          className="w-full rounded-t-md bg-gradient-to-t from-blue-600 via-cyan-400 to-purple-400"
        />
      ))}
    </div>
  );
}

export function DashboardShowcase() {
  return (
    <section id="dashboards" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Analytics Showcase"
          title="Dashboards & Reports"
          description="A preview gallery of the dashboards and reports built across training projects."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {dashboards.map((d, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={d.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
                className="glass gradient-border glow-on-hover rounded-2xl p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-blue-500/10 p-2.5 text-blue-300">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{d.name}</h3>
                      <p className="text-xs text-slate-500">{d.type}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-cyan-300 ring-1 ring-white/10">
                    {d.tool}
                  </span>
                </div>
                <MiniBars />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
