export interface ProjectFrontmatter {
  title: string;
  date: string;
  summary: string;
  tags?: string[];
}

export interface Project extends ProjectFrontmatter {
  url: string;
}

// Every .md file in src/pages/projects becomes a project page.
// Unfinished write-ups live in src/drafts so they don't get published.
const modules = import.meta.glob<{ frontmatter: ProjectFrontmatter; url: string }>(
  '../pages/projects/*.md',
  { eager: true },
);

export const projects: Project[] = Object.values(modules)
  .map((m) => ({ ...m.frontmatter, url: m.url }))
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
