import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, Send } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Field, Placeholder } from "@/components/portfolio/Placeholder";
import { Reveal } from "@/components/portfolio/Reveal";
import { PageHero } from "@/components/portfolio/SectionHeading";
import { about, certifications, education, profile, projects, skillGroups } from "@/data/profile";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Amzad Khan, Azure Data Engineer" },
      {
        name: "description",
        content: "Download Amzad Khan's resume and see a quick summary of skills, projects and education.",
      },
      { property: "og:title", content: "Resume — Amzad Khan, Azure Data Engineer" },
      {
        property: "og:description",
        content: "Resume and at-a-glance summary for Azure Data Engineer Amzad Khan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResumePage,
});

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-border pt-6">
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-primary-glow">{title}</h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function ResumePage() {
  return (
    <>
      <PageHero
        eyebrow="resume"
        title="Resume"
        description="Download the full resume, or scan the summary below."
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-24 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="glass gradient-border sticky top-24 rounded-3xl p-6 md:p-8">
            <span className="grid size-12 place-items-center rounded-xl bg-brand-gradient text-primary-foreground shadow-glow">
              <FileText className="size-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-xl font-semibold text-foreground">{profile.name} — Resume</h2>
            <p className="mt-2 text-sm text-muted-foreground">PDF · {profile.role}</p>
            <div className="mt-6 flex flex-col gap-3">
              {profile.resumeUrl ? (
                <a href={profile.resumeUrl} download className={buttonVariants({ variant: "hero", size: "xl" })}>
                  Download PDF
                </a>
              ) : (
                <>
                  <span
                    aria-disabled="true"
                    className={buttonVariants({ variant: "hero", size: "xl", className: "pointer-events-none opacity-60" })}
                  >
                    Download PDF
                  </span>
                  <p className="text-sm text-muted-foreground">
                    <Placeholder>Resume PDF to be uploaded</Placeholder>
                  </p>
                </>
              )}
              <Link to="/contact" className={buttonVariants({ variant: "glass", size: "xl" })}>
                <Send aria-hidden="true" /> Request by email
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="glass space-y-6 rounded-3xl p-6 md:p-8">
            <div>
              <p className="font-display text-2xl font-semibold text-foreground">{profile.name}</p>
              <p className="text-gradient font-display font-semibold">{profile.role}</p>
              <p className="mt-3 text-muted-foreground">{about.short}</p>
            </div>

            <Block title="Skills">
              <dl className="space-y-3">
                {skillGroups.map((g) => (
                  <div key={g.title} className="sm:flex sm:gap-4">
                    <dt className="w-48 shrink-0 text-sm font-semibold text-foreground">{g.title}</dt>
                    <dd className="text-sm text-muted-foreground">{g.skills.join(" · ")}</dd>
                  </div>
                ))}
              </dl>
            </Block>

            <Block title="Projects">
              <ul className="space-y-3">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <p className="font-semibold text-foreground">{p.title}</p>
                    <p className="text-sm text-muted-foreground">{p.stack.join(" · ")}</p>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="Experience">
              <p className="text-sm text-muted-foreground">
                <Placeholder>Internships or work experience — add only if applicable</Placeholder>
              </p>
            </Block>

            <Block title="Education">
              {education.map((e, i) => (
                <p key={i} className="text-sm text-muted-foreground">
                  <Field value={e.degree} hint="Degree" /> · <Field value={e.institution} hint="Institution" /> ·{" "}
                  <Field value={e.period} hint="Years" />
                </p>
              ))}
            </Block>

            <Block title="Certifications">
              {certifications.map((c, i) => (
                <p key={i} className="text-sm text-muted-foreground">
                  <Field value={c.name} hint="Certification" /> · <Field value={c.issuer} hint="Issuer" />
                </p>
              ))}
            </Block>
          </div>
        </Reveal>
      </section>
    </>
  );
}
