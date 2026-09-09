# Kunal Singh — Portfolio

A monochrome, terminal-inspired portfolio built with Next.js (App Router), TypeScript,
Tailwind CSS, and Framer Motion. The whole page is framed as a single system log: the
hero is a boot/`whoami` sequence, each section is a numbered `LOG_0X` entry, and the
footer exits like a terminated process.

## Stack

- **Next.js 16** (App Router, TypeScript, Turbopack)
- **Tailwind CSS v4**
- **Framer Motion** — scroll reveals, staggered lists, hover glow
- **lucide-react** — icons
- **@fontsource/inter** + **@fontsource/fira-code** — self-hosted fonts (no external
  font-CDN dependency, in keeping with an offline-first build)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # serve the production build
```

## Editing content

**Everything on the page — your name, bio, experience, projects, tech stack, and
education — lives in one file: `lib/data.ts`.** You should never need to touch a
component to update content.

- `profile` — name, role, location, bio, GitHub/resume links, and the typed lines
  in the hero terminal window.
- `navLinks` — the top nav.
- `experience` — Career Line entries. Add another object to the array and it
  automatically appears on the timeline.
- `projects` — Game Center cabinets. Each entry needs a two-digit `index` (used as
  the cabinet number), a `status` tag, `stack`, and `highlights`. Add real `links`
  (`github` / `demo`) and the card will automatically show a "source" / "demo" row
  instead of the "coming soon" placeholder.
- `techStack` — grouped, hoverable badges. Each category takes a `lucide-react`
  icon component.
- `education` — Training Logs entries.

### Adding your resume

Drop your PDF at `public/resume.pdf` — the "Resume" buttons in the header/hero/footer
already link there with a `download` attribute. (No file is included by default.)

### Adding your GitHub URL

Update `profile.socials.github.href` in `lib/data.ts`.

## Project structure

```
app/
  layout.tsx      # fonts, metadata, <html>/<body> shell
  page.tsx         # composes all sections
  globals.css      # theme tokens (font vars), monochrome scrollbar, dot-grid texture
components/
  Header.tsx       # sticky glass nav + live SYS.STATUS / uptime / location bar
  Hero.tsx         # name, bio, CTAs, typewriter terminal window
  Experience.tsx   # Career Line — vertical timeline
  Projects.tsx     # Game Center — project grid
  ProjectCard.tsx  # individual cabinet card
  TechStack.tsx    # Tech Stack Matrix — grouped badges
  Education.tsx    # Training Logs
  Footer.tsx
  SectionHeading.tsx   # shared "[ LOG_0X ]" section header
  ScrollReveal.tsx     # fade-in-on-scroll + stagger helpers (Framer Motion)
  icons/GithubMark.tsx # inline GitHub glyph (not shipped in lucide-react)
lib/
  data.ts          # <-- all portfolio content lives here
```

## Design notes

- **Strictly monochrome**: only the Tailwind `zinc` scale plus pure white/black —
  no color accents anywhere, including status indicators.
- **Two-font system**: Inter (body/UI) and Fira Code (headers, stats, decorative
  terminal text) — set as `font-sans` / `font-mono` via Tailwind's `@theme` in
  `globals.css`.
- Respects `prefers-reduced-motion`.
