import { cn } from "@/lib/cn";

type CoordinateLabelProps = {
  children: React.ReactNode;
  className?: string;
};

export function CoordinateLabel({ children, className }: CoordinateLabelProps) {
  return (
    <span
      className={cn(
        "font-mono text-xs text-on-surface-variant tracking-wide",
        className
      )}
    >
      {children}
    </span>
  );
}
