import { createFileRoute } from "@tanstack/react-router";
import { Award, GraduationCap } from "lucide-react";
import { Field, Placeholder } from "@/components/portfolio/Placeholder";
import { Reveal } from "@/components/portfolio/Reveal";
import { PageHero, SectionHeading } from "@/components/portfolio/SectionHeading";
import { SkillsGrid } from "@/components/portfolio/SkillsGrid";
import { about, certifications, education } from "@/data/profile";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Amzad Khan — Azure Data Engineer" },
      {
        name: "description",
        content: "About Amzad Khan: entry-level Azure Data Engineer. Background, focus areas, education and certifications.",
      },
      { property: "og:title", content: "About Amzad Khan — Azure Data Engineer" },
      {
        property: "og:description",
        content: "Background, focus areas, education and certifications of Azure Data Engineer Amzad Khan.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="about me" title="Hi, I'm Amzad — I build data pipelines on Azure." description={about.short} />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 md:px-8 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p>
            <Placeholder>Optional: a personal note — your background or what drew you to data engineering</Placeholder>
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="glass gradient-border rounded-3xl p-6">
            <h2 className="text-lg font-semibold text-foreground">What I focus on</h2>
            <ul className="mt-5 space-y-4">
              {about.focus.map((f, i) => (
                <li key={f.title} className="flex gap-4">
                  <span className="font-mono text-xs text-primary-glow">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-display font-semibold text-foreground">{f.title}</p>
                    <p className="text-sm text-muted-foreground">{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-border bg-navy/40">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <Reveal>
            <SectionHeading eyebrow="skills" title="Technical skills" />
          </Reveal>
          <Reveal className="mt-10" delay={100}>
            <SkillsGrid wide />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">
        <Reveal>
          <SectionHeading eyebrow="education" title="Education" />
          <div className="mt-8 space-y-4">
            {education.map((e, i) => (
              <article key={i} className="glass flex gap-4 rounded-2xl p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-gradient text-primary-foreground shadow-glow">
                  <GraduationCap className="size-5" aria-hidden="true" />
                </span>
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    <Field value={e.degree} hint="Degree & specialisation" />
                  </h3>
                  <p className="text-muted-foreground">
                    <Field value={e.institution} hint="University / college" />
                  </p>
                  <p className="font-mono text-sm text-muted-foreground">
                    <Field value={e.period} hint="Start – end year" />
                  </p>
                  {(e.details || !e.degree) && (
                    <p className="text-sm text-muted-foreground">
                      <Field value={e.details} hint="Optional: relevant coursework" />
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <SectionHeading eyebrow="certifications" title="Certifications" />
          <div className="mt-8 space-y-4">
            {certifications.map((c, i) => (
              <article key={i} className="glass flex gap-4 rounded-2xl p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-gradient text-primary-foreground shadow-glow">
                  <Award className="size-5" aria-hidden="true" />
                </span>
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    <Field value={c.name} hint="Certification name" />
                  </h3>
                  <p className="text-muted-foreground">
                    <Field value={c.issuer} hint="Issuing organisation" />
                  </p>
                  <p className="font-mono text-sm text-muted-foreground">
                    <Field value={c.date} hint="Date earned" />
                  </p>
                  {c.credentialUrl ? (
                    <a href={c.credentialUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-primary-glow hover:underline">
                      Verify credential
                    </a>
                  ) : (
                    <p className="text-sm">
                      <Placeholder>Credential link</Placeholder>
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
