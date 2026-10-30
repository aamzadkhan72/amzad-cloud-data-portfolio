import { cn } from "@/lib/utils";

/** Visible marker for details awaiting confirmation. */
export function Placeholder({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border border-dashed border-placeholder/50 bg-placeholder/10 px-2 py-0.5 font-mono text-[0.78em] text-placeholder",
        className,
      )}
      title="Placeholder — needs confirmation"
    >
      [{children}]
    </span>
  );
}

/** Renders the value, or a placeholder hint when the value is missing. */
export function Field({ value, hint, className }: { value: string | null; hint: string; className?: string }) {
  return value ? <span className={className}>{value}</span> : <Placeholder>{hint}</Placeholder>;
}
