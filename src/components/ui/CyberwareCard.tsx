"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { Project, ProjectStatus } from "@/lib/data";
import { GithubMark } from "./icons/GithubMark";
import { staggerItem } from "./ScrollReveal";
import { CyberHUDFrame } from "./CyberHUDFrame";

/*
 * Status -> accent isn't arbitrary: it follows the same meaning rule
 * CyberHUDFrame documents (cyan = steady/technical, yellow =
 * highlight/achievement, red = live/active), so a reader who's
 * learned the color language from the rest of the site already knows
 * what these mean without reading the badge text.
 */
const statusAccent: Record<ProjectStatus, "cyan" | "yellow" | "red"> = {
  "OFFLINE-FIRST": "cyan",
  "FINE-TUNED": "cyan",
  AWARDED: "yellow",
  "REAL-TIME": "red",
};

/* Tailwind's compiler statically scans source for full class-name
   strings — bg-cyber-${accent} would never get generated. Keeping the
   literal strings in this map (same pattern CyberHUDFrame uses for
   its own accent classes) is what makes the dot color actually ship. */
const dotClass: Record<"cyan" | "yellow" | "red", string> = {
  cyan: "bg-cyber-cyan",
  yellow: "bg-cyber-yellow",
  red: "bg-cyber-red",
};

/**
 * The "Cyberware Upgrade / Data Shard" project card. Same data shape
 * and layout rhythm as the old ProjectCard, wrapped in CyberHUDFrame
 * instead of a rounded bordered div — corner brackets, a live status
 * readout in the top strip (from CyberHUDFrame's built-in moduleId
 * pulse), and a hover glow keyed to the project's own status color.
 */
export function CyberwareCard({ project }: { project: Project }) {
  const hasLinks = Boolean(project.links?.github || project.links?.demo);
  const accent = statusAccent[project.status];

  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group h-full"
    >
      <CyberHUDFrame
        accent={accent}
        interactive
        cut="sm"
        label={`CABINET_${project.index}`}
        moduleId={project.status}
        footer={hasLinks ? undefined : "// repository link coming soon"}
        className="flex h-full flex-col"
      >
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-100">
                {project.title}
              </h3>
              <p className="mt-0.5 font-mono text-sm text-zinc-500">{project.subtitle}</p>
            </div>
            <span className="whitespace-nowrap border border-cyber-cyan/20 px-2.5 py-1 font-mono text-[10px] tracking-wide text-zinc-400">
              {project.date}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-zinc-400">{project.description}</p>

          <ul className="mt-4 space-y-2">
            {project.highlights.map((point) => (
              <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-zinc-400">
                <span className={`mt-1.5 h-1 w-1 flex-none rounded-full ${dotClass[accent]}`} />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-2 pt-1">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-zinc-800 bg-black/30 px-2.5 py-1 font-mono text-[11px] text-zinc-400 transition-colors group-hover:border-zinc-700 group-hover:text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {hasLinks ? (
            <div className="mt-6 flex items-center gap-4 border-t border-zinc-800/70 pt-4">
              {project.links?.github ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  <GithubMark className="h-3.5 w-3.5" />
                  source
                </a>
              ) : null}
              {project.links?.demo ? (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  demo
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </CyberHUDFrame>
    </motion.div>
  );
}
