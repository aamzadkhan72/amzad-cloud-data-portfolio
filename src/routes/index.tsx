import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Send } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Field } from "@/components/portfolio/Placeholder";
import { PipelineArchitecture } from "@/components/portfolio/PipelineArchitecture";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { LinkCard, ResumeButton, getProfileLinks } from "@/components/portfolio/ProfileLinks";
import { Reveal } from "@/components/portfolio/Reveal";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { SkillsGrid } from "@/components/portfolio/SkillsGrid";
import { about, profile, projects } from "@/data/profile";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Amzad Khan — Azure Data Engineer Portfolio" },
      {
        name: "description",
        content:
          "Amzad Khan builds scalable data pipelines with Azure Data Factory, ADLS Gen2, Azure SQL Database and PySpark.",
      },
      { property: "og:title", content: "Amzad Khan — Azure Data Engineer Portfolio" },
      {
        property: "og:description",
        content: "Building scalable data pipelines with Microsoft Azure. Projects, skills and contact details.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function CodeCard() {
  return (
    <div className="glass gradient-border animate-float relative rounded-3xl p-5 shadow-glow-lg md:p-6">
      <div className="mb-4 flex items-center gap-2" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-destructive/80" />
        <span className="size-2.5 rounded-full bg-placeholder/80" />
        <span className="size-2.5 rounded-full bg-primary-glow/80" />
        <span className="ml-3 font-mono text-xs text-muted-foreground">transform_sales.py</span>
      </div>
      <pre className="overflow-x-auto font-mono text-[12.5px] leading-6 text-muted-foreground" aria-label="Illustrative PySpark snippet">
        <code>
          <span className="text-violet-glow">from</span> pyspark.sql <span className="text-violet-glow">import</span> functions <span className="text-violet-glow">as</span> F{"\n\n"}
          raw = spark.read.<span className="text-primary-glow">option</span>(<span className="text-placeholder">"header"</span>, <span className="text-violet-glow">True</span>){"\n"}
          {"    "}.<span className="text-primary-glow">csv</span>(<span className="text-placeholder">"abfss://raw@&lt;lake&gt;/sales/"</span>){"\n\n"}
          clean = (raw{"\n"}
          {"    "}.<span className="text-primary-glow">dropDuplicates</span>(){"\n"}
          {"    "}.<span className="text-primary-glow">withColumn</span>(<span className="text-placeholder">"order_date"</span>,{"\n"}
          {"        "}F.<span className="text-primary-glow">to_date</span>(<span className="text-placeholder">"order_date"</span>))){"\n\n"}
          clean.write.<span className="text-primary-glow">jdbc</span>(azure_sql_url, <span className="text-placeholder">"dbo.sales"</span>)
        </code>
      </pre>
    </div>
  );
}

function Index() {
  const featured = projects[0]!;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="hero-aura pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 md:px-8 md:pt-24 lg:grid-cols-[1.3fr_1fr] lg:gap-10 lg:pb-28">
          <div className="min-w-0 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 font-mono text-xs text-muted-foreground">
              <span className="animate-glow-pulse size-1.5 rounded-full bg-primary-glow" />
              {profile.role} · Open to opportunities
            </p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.02] text-foreground sm:text-6xl lg:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-3 font-display text-xl font-semibold text-gradient sm:text-2xl">{profile.role}</p>
            <p className="mt-6 max-w-xl text-2xl font-medium leading-snug text-foreground/90 sm:text-3xl">
              Building <span className="text-gradient">Scalable Data Pipelines</span> with Microsoft Azure.
            </p>
            <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">{about.short}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/projects" className={buttonVariants({ variant: "hero", size: "xl" })}>
                View Projects <ArrowRight aria-hidden="true" />
              </Link>
              <ResumeButton />
              <Link to="/contact" className={buttonVariants({ variant: "glass", size: "xl" })}>
                <Send aria-hidden="true" /> Contact Me
              </Link>
            </div>

            <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4" aria-hidden="true" />
              <Field value={profile.location} hint="City, Country" />
            </p>
          </div>

          <div className="min-w-0 animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <CodeCard />
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24" aria-labelledby="arch-heading">
        <Reveal>
          <SectionHeading
            eyebrow="architecture"
            title={<span id="arch-heading">How I build data pipelines</span>}
            description="A modern Azure pipeline — ingest, store, transform and serve — designed for reliability and scale."
          />
        </Reveal>
        <Reveal className="mt-10" delay={100}>
          <PipelineArchitecture />
        </Reveal>
      </section>

      {/* About + Skills */}
      <section className="border-y border-border bg-navy/40">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading eyebrow="about me" title="Turning raw data into trusted, query-ready tables." />
            <p className="mt-5 leading-relaxed text-muted-foreground">{about.paragraphs[0]}</p>
            <Link
              to="/about"
              className={cn(buttonVariants({ variant: "link" }), "mt-4 h-auto px-0 text-base font-semibold")}
            >
              More about me <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <SkillsGrid />
          </Reveal>
        </div>
      </section>

      {/* Featured project */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="projects" title="Featured project" />
          <Link to="/projects" className={buttonVariants({ variant: "glass", size: "lg" })}>
            All projects <ArrowRight aria-hidden="true" />
          </Link>
        </Reveal>
        <Reveal className="mt-10" delay={100}>
          <ProjectCard project={featured} />
        </Reveal>
      </section>

      {/* Connect */}
      <section className="mx-auto max-w-6xl px-5 pb-24 md:px-8">
        <Reveal>
          <div className="glass gradient-border relative overflow-hidden rounded-3xl p-8 md:p-12">
            <div aria-hidden="true" className="hero-aura pointer-events-none absolute inset-0 opacity-70" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div>
                <SectionHeading
                  eyebrow="let's connect"
                  title="Hiring for a data engineering role?"
                  description="I'd love to hear about your team and the data problems you're solving."
                />
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link to="/contact" className={buttonVariants({ variant: "hero", size: "xl" })}>
                    <Send aria-hidden="true" /> Contact Me
                  </Link>
                  <ResumeButton />
                </div>
              </div>
              <div className="grid gap-3">
                {getProfileLinks().map((item) => (
                  <LinkCard key={item.label} item={item} />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
