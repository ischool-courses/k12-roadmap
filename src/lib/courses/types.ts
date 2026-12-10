// Data model for the V2 course pages (Grade 8 Flutter, Grade 9 Web).
// The layout mirrors the other grade pages: hero, four learning outcomes,
// tech stack, three-step roadmap, skills, graduation project.
// Every user-facing string is bilingual. Arabic strings may wrap technical
// English terms in {{…}} so they render as isolated LTR runs.

import type { LucideIcon } from "lucide-react";

export type Bi = { en: string; ar: string };

export type Session = {
  /** Session number within the semester (1–12). */
  n: number;
  title: Bi;
  /** What the session teaches, as a short list. */
  focus: Bi[];
  /** Tools used, as written in the session map. */
  tools: string[];
  /** The concrete thing students build in the session. */
  output: Bi;
};

export type Project = {
  id: string;
  name: string;
  icon: LucideIcon;
  tagline: Bi;
  /** e.g. "S1–S4" */
  range: string;
  introduces: Bi;
  sessions: Session[];
};

export type Outcome = { icon: string; title: Bi; body: Bi };

export type StackItem = {
  id: string;
  /** Logo image URLs, shown side by side in the tile. */
  logos: string[];
  tint: string;
  title: Bi;
  body: Bi;
};

export type Skill = { icon: string; title: Bi; body: Bi };

export type CapstoneItem = {
  id: string;
  title: Bi;
  intro: Bi;
  bullets: Bi[];
  /** A photo or illustration. When absent, a device mockup of `mockProject` is drawn. */
  image?: string;
  mockProject?: string;
  alt: string;
};

export type Semester = {
  hash: "module-1" | "module-2";
  moduleName: Bi;
  title: [Bi, Bi];
  body: Bi;
  stats: [Bi, Bi];
  /** Hero picture. When absent, a device mockup of `heroMock` is drawn. */
  heroImage?: string;
  heroMock?: string;
  heroAlt: string;
  badge: { label?: Bi; title: Bi };

  outcomesTitle: [Bi, Bi];
  outcomesBody: Bi;
  outcomes: Outcome[];

  stackTitle: Bi;
  stackBody: Bi;
  stack: StackItem[];

  roadmapTitle: [Bi, Bi];
  roadmapBody: Bi;
  roadmapImages?: string[];
  projects: Project[];

  skillsTitle: Bi;
  skillsBody: Bi;
  techSkills: Skill[];
  softSkills: Skill[];

  capstoneTitle: [Bi, Bi];
  capstoneBody: Bi;
  capstone: CapstoneItem[];
};

/** One step of the 40/40/20 human-first loop; share is the percentage of session time. */
export type LoopStep = { share: number; title: Bi; body: Bi };

export type Course = {
  grade: number;
  pdfName: string;
  frame: "phone" | "browser";
  loop: { eyebrow: Bi; title: [Bi, Bi]; body: Bi; steps: [LoopStep, LoopStep, LoopStep]; rule: Bi };
  semesters: [Semester, Semester];
};
