// Data model for the V2 course pages (Grade 8 Flutter, Grade 9 Web).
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
  tone: "blue" | "orange" | "sky";
  tagline: Bi;
  /** e.g. "S1–S4" */
  range: string;
  introduces: Bi;
  sessions: Session[];
};

export type Tool = {
  name: string;
  use: Bi;
  /** Session span, e.g. "S1–S12". */
  when: string;
  group: "code" | "ai" | "ship";
};

export type Skill = { title: Bi; body: Bi };

export type Showcase = {
  title: Bi;
  body: Bi;
  points: Bi[];
};

export type AddOn = {
  title: Bi;
  body: Bi;
  sessions: { n: number; title: Bi; focus: Bi; output: Bi }[];
  note: Bi;
};

export type Semester = {
  hash: "module-1" | "module-2";
  chip: Bi;
  title: [Bi, Bi];
  body: Bi;
  stats: Bi;
  projects: Project[];
  tools: Tool[];
  techSkills: Skill[];
  softSkills: Skill[];
  showcase: Showcase;
  addOn?: AddOn;
};

export type LoopStep = { share?: number; title: Bi; body: Bi };

export type Course = {
  grade: number;
  pdfName: string;
  /** Short name of the course, used in the PDF and head tags. */
  courseName: Bi;
  frame: "phone" | "browser";
  loop: { title: Bi; body: Bi; steps: LoopStep[] };
  semesters: [Semester, Semester];
};
