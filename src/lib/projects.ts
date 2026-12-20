export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  repositoryUrl?: string;
};

// Add finished projects here and they appear on the Projects page automatically.
export const PROJECTS: Project[] = [];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
