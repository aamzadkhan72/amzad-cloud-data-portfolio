import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, MapPin } from "lucide-react";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Field } from "@/components/portfolio/Placeholder";
import { LinkCard, ResumeButton, getProfileLinks } from "@/components/portfolio/ProfileLinks";
import { Reveal } from "@/components/portfolio/Reveal";
import { PageHero } from "@/components/portfolio/SectionHeading";
import { profile } from "@/data/profile";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Amzad Khan — Azure Data Engineer" },
      {
        name: "description",
        content: "Get in touch with Amzad Khan by email, LinkedIn or GitHub about Azure data engineering roles.",
      },
      { property: "og:title", content: "Contact Amzad Khan — Azure Data Engineer" },
      {
        property: "og:description",
        content: "Reach Amzad Khan by email, LinkedIn or GitHub.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={buttonVariants({ variant: "glass", size: "xl" })}
      onClick={async () => {
        await navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
    >
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      {copied ? "Copied!" : "Copy email"}
      <span className="sr-only" aria-live="polite">
        {copied ? "Email copied to clipboard" : ""}
      </span>
    </button>
  );
}

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="contact"
        title="Let's talk data."
        description="Open to entry-level Azure data engineering opportunities. The fastest way to reach me is email or LinkedIn."
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-24 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="grid content-start gap-4">
          {getProfileLinks().map((item) => (
            <LinkCard key={item.label} item={item} />
          ))}
        </Reveal>

        <Reveal delay={120}>
          <div className="glass gradient-border relative overflow-hidden rounded-3xl p-6 md:p-8">
            <div aria-hidden="true" className="hero-aura pointer-events-none absolute inset-0 opacity-60" />
            <div className="relative">
              <h2 className="text-2xl font-semibold text-foreground">Recruiters & hiring managers</h2>
              <p className="mt-3 text-muted-foreground">
                Send a short note about the role and team — I'll get back to you as soon as I can.
              </p>
              <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4" aria-hidden="true" />
                <Field value={profile.location} hint="City, Country" />
              </p>
              <div className="mt-8 flex flex-col gap-3">
                {profile.email && (
                  <>
                    <a
                      href={`mailto:${profile.email}?subject=${encodeURIComponent("Opportunity for Amzad Khan")}`}
                      className={buttonVariants({ variant: "hero", size: "xl" })}
                    >
                      Email me
                    </a>
                    <CopyEmail email={profile.email} />
                  </>
                )}
                <ResumeButton />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
