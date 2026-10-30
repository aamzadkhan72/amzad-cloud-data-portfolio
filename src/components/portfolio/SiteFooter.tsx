import { Link } from "@tanstack/react-router";
import { profile } from "@/data/profile";
import { getProfileLinks } from "./ProfileLinks";

export function SiteFooter() {
  const links = getProfileLinks().filter((l) => l.href);
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-display font-semibold text-foreground">{profile.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">{profile.role}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <Link to="/about" className="hover:text-foreground">About</Link>
          <Link to="/projects" className="hover:text-foreground">Projects</Link>
          <Link to="/resume" className="hover:text-foreground">Resume</Link>
          <Link to="/contact" className="hover:text-foreground">Contact</Link>
          {links.map((l) => (
            <a key={l.label} href={l.href!} className="hover:text-foreground" target={l.external ? "_blank" : undefined} rel={l.external ? "noreferrer" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
