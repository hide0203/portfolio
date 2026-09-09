"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "@/lib/data";

function useUptime() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => {
      setSeconds(Math.floor((Date.now() - start) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

export function Header() {
  const uptime = useUptime();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/70 bg-zinc-950/70 backdrop-blur-md">
      {/* top status strip */}
      <div className="hidden border-b border-zinc-900 px-6 py-1.5 font-mono text-[11px] tracking-wide text-zinc-500 sm:flex sm:items-center sm:justify-between lg:px-10">
        <div className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-zinc-300 opacity-40" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-zinc-200" />
          </span>
          <span>
            SYS.STATUS: <span className="text-zinc-300">{profile.status}</span>
          </span>
        </div>
        <div className="flex items-center gap-6">
          <span>UPTIME: {uptime}</span>
          <span>
            LOCATION: <span className="text-zinc-300">{profile.location}</span>
          </span>
        </div>
      </div>

      {/* main nav row */}
      <div className="flex items-center justify-between px-6 py-4 lg:px-10">
        <a
          href="#home"
          className="font-mono text-sm font-semibold tracking-wider text-zinc-100"
        >
          <span className="text-zinc-600">~/</span>kunal.singh
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-[0.15em] text-zinc-400 transition-colors hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="text-zinc-300 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-zinc-900 md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md px-2 py-2 font-mono text-sm uppercase tracking-wide text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-zinc-100"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
