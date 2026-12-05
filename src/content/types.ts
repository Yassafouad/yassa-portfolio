import type { IconName } from "@/components/ui/icons";

export type Platform = "Web" | "Desktop" | "Mobile" | "3D" | "Game";
export type ProjectKind = "case-study" | "client" | "lab";
export type Audience = "clients" | "companies" | "partners";

export interface Project {
  slug: string;
  kind: ProjectKind;
  order: number;
  title: string;
  summary: string;
  role: string;
  year: number;
  platforms: Platform[];
  stack: string[];
  cover?: string;
  gallery?: string[];
  live?: string;
  /** Steps for trying the live demo, shown under the cover. */
  demo?: string[];
  /** Screen recording of the product running, shown under the cover. */
  video?: { src: string; poster: string };
  client?: string;
  /** Client wording when real client names are hidden (defaults to "Saudi travel agency"). */
  clientAnon?: string;
  /** Short name for the footer's case study list. */
  navLabel?: string;
  problem?: string;
  solution?: string;
  highlights?: string[];
  /** Honest disclaimer shown on the case study. */
  note?: string;
}

export interface Service {
  title: string;
  icon: IconName;
  blurb: string;
  audiences: Audience[];
}

export interface TimelineItem {
  role: string;
  org: string;
  period: string;
}
