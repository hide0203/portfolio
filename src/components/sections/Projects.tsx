import { projects } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CyberwareCard } from "@/components/ui/CyberwareCard";
import { StaggerGroup } from "@/components/ui/ScrollReveal";

export function Projects() {
  return (
    <section id="projects" className="border-t border-zinc-900 px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          log="LOG_02"
          title="Game Center"
          description="Four cabinets, four different problems."
        />

        <StaggerGroup className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <CyberwareCard key={project.title} project={project} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
