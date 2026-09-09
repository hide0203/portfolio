"use client";

import { techStack } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal, StaggerGroup, staggerItem } from "@/components/ui/ScrollReveal";
import { motion } from "framer-motion";

export function TechStack() {
  return (
    <section id="stack" className="border-t border-zinc-900 px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          log="LOG_03"
          title="Tech Stack Matrix"
          description="The tools that actually show up in the commit history, grouped by where they sit in the stack."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {techStack.map((group, i) => {
            const Icon = group.icon;
            return (
              <ScrollReveal
                key={group.category}
                delay={i * 0.06}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
              >
                <div className="flex items-center gap-2.5 border-b border-zinc-800/70 pb-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400">
                    <Icon size={15} />
                  </span>
                  <h3 className="font-mono text-sm font-semibold uppercase tracking-wide text-zinc-300">
                    {group.category}
                  </h3>
                </div>

                <StaggerGroup className="mt-5 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <motion.span
                      key={item}
                      variants={staggerItem}
                      whileHover={{ y: -2 }}
                      className="cursor-default rounded-md border border-zinc-800 bg-zinc-950/60 px-3 py-1.5 font-mono text-xs text-zinc-400 transition-colors duration-200 hover:border-zinc-500 hover:bg-zinc-900 hover:text-zinc-100"
                    >
                      {item}
                    </motion.span>
                  ))}
                </StaggerGroup>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
