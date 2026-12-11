export type ProjectSize = "large" | "medium" | "small";

export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  technologies: string[];
  screenshots: ProjectScreenshot[];
  liveUrl: string;
  githubUrl: string;
  size: ProjectSize;
  previewBackground?: string;
}
