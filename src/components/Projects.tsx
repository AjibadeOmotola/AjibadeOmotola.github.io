import { person } from "@/content/site";
import type { Project } from "@/lib/projects";
import { GithubIcon } from "./BrandIcons";
import { ProjectsExplorer } from "./ProjectsExplorer";
import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <Section id="projects" className="border-t border-border">
      <SectionHeader index="04" label="projects" title="Selected work">
        <a
          href={person.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-fg"
        >
          <GithubIcon className="size-4" />
          github.com/{person.githubHandle}
        </a>
      </SectionHeader>
      <ProjectsExplorer projects={projects} />
    </Section>
  );
}
