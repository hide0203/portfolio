import { Briefcase } from "lucide-react";
import { experience } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Experience() {
  return (
    <section id="experience" className="px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          log="LOG_01"
          title="Career Line"
          description="A timeline of where the work has actually happened — not a list of titles."
        />

        <div className="relative pl-8">
          {/* the vertical timeline spine */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-zinc-700 via-zinc-800 to-transparent" />

          {experience.map((entry, i) => (
            <ScrollReveal key={entry.company} delay={i * 0.08} className="relative pb-4 last:pb-0">
              {/* node */}
              <span className="absolute -left-8 top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-zinc-950 bg-zinc-100 ring-4 ring-zinc-950">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-950" />
              </span>

              <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400">
                      <Briefcase size={16} />
                    </span>
                    <div>
                      <h3 className="font-mono text-base font-semibold text-zinc-100 sm:text-lg">
                        {entry.role}
                      </h3>
                      <p className="text-sm text-zinc-500">
                        {entry.company} · {entry.location}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 font-mono text-[11px] tracking-wide text-zinc-400">
                    {entry.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-zinc-800/70 pt-5">
                  {entry.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-zinc-400">
                      <span className="mt-2 h-1 w-1 flex-none rounded-full bg-zinc-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}

          {/* trailing marker implying the line continues */}
          <div className="relative pt-2">
            <span className="absolute -left-8 top-3 h-1.5 w-1.5 rounded-full bg-zinc-700" />
            <p className="font-mono text-xs tracking-wide text-zinc-600">
              process still running…
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
