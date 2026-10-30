import { Cloud, Code2, Layers } from "lucide-react";
import { skillGroups } from "@/data/profile";

const icons = [Cloud, Code2, Layers];

export function SkillsGrid({ wide = false }: { wide?: boolean }) {
  return (
    <div className={wide ? "grid gap-4 md:grid-cols-3" : "grid gap-4"} aria-label="Skills">
      {skillGroups.map((group, i) => {
        const Icon = icons[i % icons.length] ?? Layers;
        return (
          <div
            key={group.title}
            className="glass group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-glow/50"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-lg border border-border bg-background/60 text-primary-glow transition-colors group-hover:text-violet-glow">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-foreground">{group.title}</h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {group.caption}
                </p>
              </div>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-border bg-background/60 px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary-glow/60"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
