import { Download } from "lucide-react";
import { profile } from "@/lib/data";
import { GithubMark } from "@/components/ui/icons/GithubMark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-900 px-6 py-12 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
        <div>
          <p className="font-mono text-xs tracking-widest text-zinc-600">
            PROCESS EXITED (0)
          </p>
          <p className="mt-1 font-mono text-sm text-zinc-400">
            {profile.name} · {profile.location} · © {year}
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={profile.socials.github.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-100"
          >
            <GithubMark className="h-4 w-4" />
            {profile.socials.github.label}
          </a>
          <a
            href={profile.socials.resume.href}
            download
            className="inline-flex items-center gap-2 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-100"
          >
            <Download className="h-4 w-4" />
            {profile.socials.resume.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
