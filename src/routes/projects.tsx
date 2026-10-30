import { createFileRoute } from "@tanstack/react-router";
import { PipelineArchitecture } from "@/components/portfolio/PipelineArchitecture";
import { ProjectCard, ProjectSlotCard } from "@/components/portfolio/ProjectCard";
import { Reveal } from "@/components/portfolio/Reveal";
import { PageHero, SectionHeading } from "@/components/portfolio/SectionHeading";
import { projects, upcomingProjectSlots } from "@/data/profile";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Amzad Khan, Azure Data Engineer" },
      {
        name: "description",
        content:
          "Data engineering projects by Amzad Khan, including a retail sales pipeline built with Azure Data Factory, ADLS Gen2, PySpark and Azure SQL Database.",
      },
      { property: "og:title", content: "Projects — Amzad Khan, Azure Data Engineer" },
      {
        property: "og:description",
        content: "Azure data engineering projects: pipelines, transformations and data models.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="projects"
        title="Data engineering projects"
        description="Hands-on pipelines built on Microsoft Azure. Open a card to explore each pipeline stage."
      />

      <section className="mx-auto max-w-6xl space-y-8 px-5 pb-16 md:px-8">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 80}>
            <ProjectCard project={p} defaultOpen={i === 0} />
          </Reveal>
        ))}
        <Reveal delay={100}>
          <PipelineArchitecture title="retail_sales_pipeline.architecture" />
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24 md:px-8" aria-labelledby="more-projects">
        <Reveal>
          <SectionHeading
            eyebrow="more projects"
            title={<span id="more-projects">More data engineering projects</span>}
            description="New projects are added here as they're completed."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {Array.from({ length: upcomingProjectSlots }, (_, i) => (
            <Reveal key={i} delay={i * 100}>
              <ProjectSlotCard index={projects.length + i + 1} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
