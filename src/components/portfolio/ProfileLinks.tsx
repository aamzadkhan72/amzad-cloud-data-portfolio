import { Link } from "@tanstack/react-router";
import { ArrowUpRight, FileDown, Github, Linkedin, Mail, type LucideIcon } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Placeholder } from "./Placeholder";

type LinkItem = { label: string; href: string | null; icon: LucideIcon; hint: string; external?: boolean };

export function getProfileLinks(): LinkItem[] {
  return [
    { label: "GitHub", href: profile.githubUrl, icon: Github, hint: "GitHub profile URL", external: true },
    { label: "LinkedIn", href: profile.linkedinUrl, icon: Linkedin, hint: "LinkedIn profile URL", external: true },
    {
      label: "Email",
      href: profile.email ? `mailto:${profile.email}` : null,
      icon: Mail,
      hint: "Email address",
    },
  ];
}

export function LinkCard({ item }: { item: LinkItem }) {
  const Icon = item.icon;
  const inner = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-gradient text-primary-foreground shadow-glow">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display font-semibold text-foreground">{item.label}</span>
        <span className="mt-1 block truncate text-sm text-muted-foreground">
          {item.href ? item.href.replace(/^mailto:|^https?:\/\/(www\.)?/, "") : <Placeholder>{item.hint}</Placeholder>}
        </span>
      </span>
      {item.href && (
        <ArrowUpRight
          className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
          aria-hidden="true"
        />
      )}
    </>
  );
  const cls =
    "glass group flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary-glow/60 hover:shadow-glow";

  return item.href ? (
    <a
      href={item.href}
      className={cls}
      {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

/** Downloads the resume when available; otherwise sends visitors to the resume page. */
export function ResumeButton({
  variant = "glass",
  className,
}: {
  variant?: "hero" | "glass";
  className?: string;
}) {
  const cls = cn(buttonVariants({ variant, size: "xl" }), className);
  if (profile.resumeUrl) {
    return (
      <a href={profile.resumeUrl} download className={cls}>
        <FileDown aria-hidden="true" /> Download Resume
      </a>
    );
  }
  return (
    <Link to="/resume" className={cls}>
      <FileDown aria-hidden="true" /> Download Resume
    </Link>
  );
}
