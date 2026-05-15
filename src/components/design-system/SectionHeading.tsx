import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  children: React.ReactNode;
  className?: string;
  as?: "h2" | "h3" | "h4";
};

export function SectionHeading({
  children,
  className,
  as: Component = "h2",
}: SectionHeadingProps) {
  return (
    <Component
      className={cn(
        "font-mono uppercase tracking-widest text-sm text-on-surface-variant",
        className
      )}
    >
      <span className="text-secondary mr-2">&mdash;</span>
      {children}
    </Component>
  );
}
