"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/lib/data";
import { GithubMark } from "./icons/GithubMark";
import { staggerItem } from "./ScrollReveal";

export function ProjectCard({ project }: { project: Project }) {
  const hasLinks = Boolean(project.links?.github || project.links?.demo);

  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 transition-colors duration-300 hover:border-zinc-600 hover:shadow-[0_0_60px_-15px_rgba(244,244,244,0.22)]"
    >
      {/* cabinet header bar */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-950/40 px-5 py-3">
        <span className="font-mono text-[11px] tracking-widest text-zinc-500">
          CABINET_{project.index}
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-zinc-300 opacity-30 group-hover:opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-zinc-300" />
          </span>
          {project.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-mono text-lg font-semibold tracking-tight text-zinc-100">
              {project.title}
            </h3>
            <p className="mt-0.5 text-sm text-zinc-500">{project.subtitle}</p>
          </div>
          <span className="whitespace-nowrap rounded-full border border-zinc-800 px-2.5 py-1 font-mono text-[10px] tracking-wide text-zinc-500">
            {project.date}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>

        <ul className="mt-4 space-y-2">
          {project.highlights.map((point) => (
            <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-zinc-400">
              <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-zinc-600" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2 pt-1">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-zinc-800 bg-zinc-950/60 px-2.5 py-1 font-mono text-[11px] text-zinc-400 transition-colors group-hover:border-zinc-700 group-hover:text-zinc-300"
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
        ) : (
          <div className="mt-6 border-t border-zinc-800/70 pt-4">
            <span className="font-mono text-[11px] tracking-wide text-zinc-600">
              {"// repository link coming soon"}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
