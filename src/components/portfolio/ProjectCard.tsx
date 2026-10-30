import { ArrowUpRight, ChevronDown, FolderGit2, Plus } from "lucide-react";
import { useId, useState } from "react";
import type { Project } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Placeholder } from "./Placeholder";

function useSpotlight() {
  return (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
}

export function ProjectCard({ project, defaultOpen = false }: { project: Project; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const onMove = useSpotlight();

  return (
    <article
      onMouseMove={onMove}
      className="spotlight glass gradient-border group rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow-lg md:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-brand-gradient text-primary-foreground shadow-glow">
            <FolderGit2 className="size-5" aria-hidden="true" />
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-primary-glow">
            Featured project
          </span>
        </div>
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-glow hover:underline"
          >
            View code <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        ) : (
          <Placeholder>GitHub repo link</Placeholder>
        )}
      </div>

      <h3 className="mt-6 text-2xl font-semibold text-foreground md:text-3xl">{project.title}</h3>
      <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{project.summary}</p>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-border bg-background/60 px-3 py-1 font-mono text-xs text-foreground"
          >
            {tech}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="mt-6 inline-flex items-center gap-2 rounded-xl border border-border bg-background/50 px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary-glow/60"
      >
        {open ? "Hide pipeline details" : "Explore pipeline details"}
        <ChevronDown
          className={cn("size-4 transition-transform duration-300", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-500 ease-out",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
        inert={!open}
      >
        <div className="overflow-hidden">
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {project.stages.map((s, i) => (
              <li key={s.step} className="rounded-2xl border border-border bg-background/60 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-glow">
                  {String(i + 1).padStart(2, "0")} · {s.step}
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-foreground">{s.tool}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.detail}</p>
              </li>
            ))}
          </ol>

          <div className="mt-5 rounded-2xl border border-dashed border-placeholder/40 bg-placeholder/5 p-4">
            <p className="text-sm font-semibold text-foreground">Details to confirm</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.pending.map((p) => (
                <li key={p}>
                  <Placeholder>{p}</Placeholder>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectSlotCard({ index }: { index: number }) {
  const onMove = useSpotlight();
  return (
    <article
      onMouseMove={onMove}
      className="spotlight flex min-h-56 flex-col justify-between rounded-3xl border border-dashed border-border bg-surface/40 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary-glow/50"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          Project {String(index).padStart(2, "0")}
        </span>
        <span className="grid size-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors group-hover:text-foreground">
          <Plus className="size-4" aria-hidden="true" />
        </span>
      </div>
      <div className="mt-6 space-y-3">
        <h3 className="text-lg font-semibold text-foreground">
          <Placeholder>Project title</Placeholder>
        </h3>
        <p className="text-sm text-muted-foreground">
          <Placeholder>Short description, tech stack & repo link</Placeholder>
        </p>
      </div>
    </article>
  );
}
