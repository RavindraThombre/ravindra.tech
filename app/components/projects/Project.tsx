import type { LucideIcon } from "lucide-react";

export type ProjectMockup = "lms";

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  technologies: string[];
  /** Real screenshot in /public, e.g. "/projects/bluecloudmentor.webp" */
  image?: string;
  /** Animated preview used when there is no screenshot yet */
  mockup?: ProjectMockup;
  liveUrl?: string;
  githubUrl?: string;
  icon: LucideIcon;
};
