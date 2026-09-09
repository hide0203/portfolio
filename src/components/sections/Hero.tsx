"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { profile } from "@/lib/data";
import { GithubMark } from "@/components/ui/icons/GithubMark";
import { CyberHUDFrame } from "@/components/ui/CyberHUDFrame";
import { GlitchText } from "@/components/ui/GlitchText";

type TypedLine = { prompt: string; output: string; outputTyped: string; done: boolean };

/** Types out the terminal lines one character at a time, one line after another. */
function useTypewriter() {
  const [lines, setLines] = useState<TypedLine[]>(
    profile.terminalLines.map((l) => ({ ...l, outputTyped: "", done: false }))
  );

  useEffect(() => {
    let lineIndex = 0;
    let charIndex = 0;
    let cancelled = false;

    function tick() {
      if (cancelled || lineIndex >= profile.terminalLines.length) return;

      const target = profile.terminalLines[lineIndex].output;
      charIndex += 1;

      setLines((prev) => {
        const next = [...prev];
        next[lineIndex] = {
          ...next[lineIndex],
          outputTyped: target.slice(0, charIndex),
          done: charIndex >= target.length,
        };
        return next;
      });

      if (charIndex >= target.length) {
        lineIndex += 1;
        charIndex = 0;
        setTimeout(tick, 420);
      } else {
        setTimeout(tick, 14);
      }
    }

    const startTimer = setTimeout(tick, 500);
    return () => {
      cancelled = true;
      clearTimeout(startTimer);
    };
  }, []);

  return lines;
}

export function Hero() {
  const lines = useTypewriter();

  return (
    <section
      id="home"
      className="bg-dot-grid relative flex min-h-[92vh] items-center overflow-hidden px-6 pt-16 pb-20 lg:px-10"
    >
      {/* fade the dot grid toward the edges so it reads as texture, not noise */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-void)_75%)]" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        {/* left: identity */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-500"
          >
            {"// portfolio.init()"}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-glow mt-4 font-mono text-5xl font-bold tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl"
          >
            <GlitchText text={profile.name} accent="yellow" />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 font-mono text-lg text-zinc-400 sm:text-xl"
          >
            <span className="text-zinc-600">{"// "}</span>
            {profile.role}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl space-y-4"
          >
            {profile.bio.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={profile.socials.github.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-md bg-zinc-100 px-5 py-2.5 font-mono text-sm font-medium text-zinc-950 transition-all hover:bg-white hover:shadow-[0_0_30px_-6px_rgba(244,244,245,0.5)]"
            >
              <GithubMark className="h-4 w-4" />
              {profile.socials.github.label}
            </a>
            <a
              href={profile.socials.resume.href}
              download
              className="inline-flex items-center gap-2 rounded-md border border-zinc-700 bg-zinc-900/50 px-5 py-2.5 font-mono text-sm font-medium text-zinc-200 transition-all hover:border-zinc-500 hover:bg-zinc-900 hover:text-zinc-50"
            >
              <Download className="h-4 w-4" />
              {profile.socials.resume.label}
            </a>
          </motion.div>
        </div>

        {/* right: terminal window signature element */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <CyberHUDFrame
            accent="cyan"
            cut="lg"
            label="SYS.TERMINAL"
            moduleId={profile.handle}
            footer="LINK STATUS // STABLE"
            className="shadow-2xl shadow-black/40"
          >
            <div className="flex items-center gap-2 border-b border-cyber-cyan/15 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="ml-2 font-mono text-[11px] tracking-wide text-zinc-500">
                {profile.handle}:~
              </span>
            </div>

            <div className="min-h-[220px] px-5 py-5 font-mono text-[13px] leading-relaxed sm:text-sm">
              {lines.map((line, i) => (
                <div key={`${line.prompt}-${i}`} className="mb-3">
                  <div className="text-zinc-500">
                    <span className="text-zinc-600">{profile.handle}:~$</span>{" "}
                    <span className="text-zinc-300">{line.prompt}</span>
                  </div>
                  {line.outputTyped ? (
                    <div className="text-zinc-400">
                      <span className="text-zinc-600">{">"}</span>{" "}
                      {line.outputTyped}
                      {!line.done && i === lines.findIndex((l) => !l.done) ? (
                        <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-zinc-300 align-middle" />
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </CyberHUDFrame>
        </motion.div>
      </div>
    </section>
  );
}
