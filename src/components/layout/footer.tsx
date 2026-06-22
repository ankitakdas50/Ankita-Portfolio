import { Github, Linkedin, Mail } from "lucide-react";
import { personal } from "@/data/resume";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070a14] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {personal.name}. Built with Next.js &amp; Framer Motion.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            className="text-slate-400 transition hover:text-cyan-400"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-slate-400 transition hover:text-cyan-400"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="text-slate-400 transition hover:text-cyan-400"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
