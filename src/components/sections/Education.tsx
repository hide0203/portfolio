import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Education() {
  return (
    <section id="education" className="border-t border-zinc-900 px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          log="LOG_04"
          title="Training Logs"
          description="The formal record — degrees, dates, and scores."
        />

        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50">
          {education.map((entry, i) => (
            <ScrollReveal
              key={entry.degree + entry.institution}
              delay={i * 0.06}
              className={
                i !== education.length - 1
                  ? "border-b border-zinc-800/70"
                  : ""
              }
            >
              <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400">
                    <GraduationCap size={18} />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] tracking-widest text-zinc-600">
                      [LOG] {entry.period} ::
                    </p>
                    <h3 className="mt-0.5 font-mono text-base font-semibold text-zinc-100 sm:text-lg">
                      {entry.degree}
                    </h3>
                    <p className="text-sm text-zinc-500">{entry.institution}</p>
                  </div>
                </div>

                <div className="ml-14 flex items-baseline gap-2 sm:ml-0">
                  <span className="font-mono text-2xl font-semibold text-zinc-100 sm:text-3xl">
                    {entry.score}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wide text-zinc-500">
                    {entry.scoreLabel}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
