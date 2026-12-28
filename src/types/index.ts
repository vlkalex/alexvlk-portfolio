export type { ExperienceRole } from "./experience";
export type { Project, ProjectLink } from "./project";

export interface Screenshot {
  src: string;
  alt: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ApproachItemContent {
  title: string;
  description: string;
}

export interface WorkStep {
  title: string;
  description: string;
}

export interface TimelineEntry {
  time: string;
  title: string;
  description: string;
}

export interface SimulatorLane {
  user: string;
  device: string;
  note: string;
}
