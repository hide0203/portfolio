import type { LucideIcon } from "lucide-react";
import { Cpu, GitBranch, Terminal } from "lucide-react";
import profileData from "@/config/profileData.json";

/* ------------------------------------------------------------------ */
/*  TYPES                                                              */
/* ------------------------------------------------------------------ */
/*
 * Content now lives in src/config/profileData.json (see below), but
 * every component still imports its shape from here. That split is
 * deliberate: the JSON is what you edit when your resume changes; the
 * types below are what keep that edit honest at compile time.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  handle: string;
  role: string;
  location: string;
  status: "ONLINE" | "OFFLINE" | "AWAY";
  bio: string[];
  socials: {
    github: SocialLink;
    resume: SocialLink;
  };
  terminalLines: { prompt: string; output: string }[];
}

export interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  period: string;
  points: string[];
}

export type ProjectStatus = "OFFLINE-FIRST" | "AWARDED" | "FINE-TUNED" | "REAL-TIME";

export interface Project {
  index: string;
  title: string;
  subtitle: string;
  date: string;
  status: ProjectStatus;
  description: string;
  stack: string[];
  highlights: string[];
  links?: {
    github?: string;
    demo?: string;
  };
}

export type TechIconKey = "terminal" | "cpu" | "git-branch";

export interface TechCategory {
  category: string;
  icon: LucideIcon;
  items: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  score: string;
  scoreLabel: string;
}

/* ------------------------------------------------------------------ */
/*  ICON RESOLUTION                                                    */
/* ------------------------------------------------------------------ */
/*
 * JSON can't hold a component reference, so profileData.json stores a
 * string key ("terminal", "cpu", "git-branch") per tech category, and
 * this map is the single place that resolves each key to its Lucide
 * icon. Add new icons here, not in the JSON.
 */
const iconMap: Record<TechIconKey, LucideIcon> = {
  terminal: Terminal,
  cpu: Cpu,
  "git-branch": GitBranch,
};

/* ------------------------------------------------------------------ */
/*  DATA — sourced from src/config/profileData.json                   */
/* ------------------------------------------------------------------ */

export const profile: Profile = profileData.profile as Profile;

export const navLinks: NavLink[] = profileData.navLinks;

export const experience: ExperienceEntry[] = profileData.experience;

export const projects: Project[] = profileData.projects as Project[];

export const techStack: TechCategory[] = profileData.techStack.map((entry) => ({
  category: entry.category,
  icon: iconMap[entry.icon as TechIconKey],
  items: entry.items,
}));

export const education: EducationEntry[] = profileData.education;
