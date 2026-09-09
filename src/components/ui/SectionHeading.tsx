import { ScrollReveal } from "./ScrollReveal";
import { GlitchText } from "./GlitchText";

interface SectionHeadingProps {
  log: string; // e.g. "LOG_02"
  title: string;
  description?: string;
}

export function SectionHeading({ log, title, description }: SectionHeadingProps) {
  return (
    <ScrollReveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-zinc-500">
        <span className="text-zinc-600">[</span>
        <span className="text-cyber-cyan/80">{log}</span>
        <span className="text-zinc-600">]</span>
        <span className="h-px flex-1 bg-gradient-to-r from-cyber-cyan/25 to-transparent" />
      </div>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
        <GlitchText text={title} accent="cyan" />
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          {description}
        </p>
      ) : null}
    </ScrollReveal>
  );
}
