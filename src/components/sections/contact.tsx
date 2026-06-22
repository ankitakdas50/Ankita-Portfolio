"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Download, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { personal } from "@/data/resume";

const contactLinks = [
  { icon: Mail, label: personal.email, href: `mailto:${personal.email}` },
  { icon: Phone, label: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: personal.location, href: "#" },
  { icon: Linkedin, label: "linkedin.com/in/ankita-das", href: personal.linkedin },
  { icon: Github, label: "GitHub Profile", href: personal.github },
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio inquiry from ${data.get("name")}`);
    const body = encodeURIComponent(String(data.get("message") ?? ""));
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Data-Driven"
          description="Open to entry-level Data Analyst roles, internships, and collaborations."
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="glass gradient-border rounded-2xl p-8"
          >
            <h3 className="mb-6 text-lg font-semibold text-white">Get in Touch</h3>
            <div className="space-y-4">
              {contactLinks.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl bg-white/5 p-3 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  <span className="rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-2 text-cyan-300">
                    <c.icon size={16} />
                  </span>
                  {c.label}
                </a>
              ))}
            </div>
            <Button asChild className="mt-8 w-full">
              <a href={personal.resumeFile} download>
                <Download size={16} /> Download Resume
              </a>
            </Button>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="glass gradient-border rounded-2xl p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label className="mb-1.5 block text-xs font-medium text-slate-400">Name</label>
                <input
                  required
                  name="name"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/50"
                  placeholder="Your name"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="mb-1.5 block text-xs font-medium text-slate-400">Email</label>
                <input
                  required
                  type="email"
                  name="email"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/50"
                  placeholder="you@example.com"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-slate-400">Message</label>
                <textarea
                  required
                  name="message"
                  rows={5}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/50"
                  placeholder="Tell me about the opportunity..."
                />
              </div>
            </div>
            <Button type="submit" className="mt-6 w-full">
              <Send size={16} /> {status === "sent" ? "Opening your mail client..." : "Send Message"}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
