import { ChartColumn, Cpu, Database, HardDrive, Server, Workflow, type LucideIcon } from "lucide-react";
import { Fragment } from "react";

type Node = { icon: LucideIcon; stage: string; name: string; detail: string };

const nodes: Node[] = [
  { icon: Database, stage: "Source", name: "Source Data", detail: "Raw files & systems" },
  { icon: Workflow, stage: "Ingest", name: "Azure Data Factory", detail: "Orchestrate & copy" },
  { icon: HardDrive, stage: "Store", name: "ADLS Gen2", detail: "Raw → curated zones" },
  { icon: Cpu, stage: "Transform", name: "PySpark", detail: "Clean & reshape" },
  { icon: Server, stage: "Serve", name: "Azure SQL Database", detail: "Modelled tables" },
  { icon: ChartColumn, stage: "Consume", name: "Analytics", detail: "SQL & reporting" },
];

function Connector() {
  return (
    <li aria-hidden="true" className="flex items-center justify-center lg:flex-1">
      <span className="flow-y block h-8 w-0.5 rounded-full opacity-80 lg:flow-x lg:h-0.5 lg:w-full lg:min-w-4" />
    </li>
  );
}

export function PipelineArchitecture({ title = "pipeline.architecture" }: { title?: string }) {
  return (
    <figure
      className="glass gradient-border relative overflow-hidden rounded-3xl p-5 shadow-glow-lg md:p-8"
      aria-labelledby="pipeline-caption"
    >
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-destructive/80" />
          <span className="size-2.5 rounded-full bg-placeholder/80" />
          <span className="size-2.5 rounded-full bg-primary-glow/80" />
          <span className="ml-3 font-mono text-xs text-muted-foreground">{title}</span>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-3 py-1 font-mono text-[11px] text-muted-foreground">
          <span className="animate-glow-pulse size-1.5 rounded-full bg-primary-glow" />
          data flow
        </span>
      </div>

      <ol className="relative flex flex-col lg:flex-row lg:items-stretch">
        {nodes.map((node, i) => {
          const Icon = node.icon;
          return (
            <Fragment key={node.name}>
              {i > 0 && <Connector />}
              <li className="group flex items-center gap-4 rounded-2xl border border-border bg-background/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary-glow/60 hover:shadow-glow lg:w-[8.5rem] lg:shrink-0 lg:flex-col lg:gap-3 lg:text-center xl:w-36">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-gradient text-primary-foreground shadow-glow transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-glow">
                    {String(i + 1).padStart(2, "0")} · {node.stage}
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold leading-snug text-foreground">
                    {node.name}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{node.detail}</p>
                </div>
              </li>
            </Fragment>
          );
        })}
      </ol>

      <figcaption id="pipeline-caption" className="relative mt-6 text-sm text-muted-foreground">
        Reference architecture: source data is ingested by Azure Data Factory into ADLS Gen2,
        transformed with PySpark, and served from Azure SQL Database for analytics.
      </figcaption>
    </figure>
  );
}
