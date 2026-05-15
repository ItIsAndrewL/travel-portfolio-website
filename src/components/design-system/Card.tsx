import { cn } from "@/lib/cn";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  elevated?: boolean;
  as?: React.ElementType;
};

export function Card({
  children,
  className,
  elevated = false,
  as: Component = "div",
}: CardProps) {
  return (
    <Component
      className={cn(
        "bg-surface-container-lowest p-6 rounded-md",
        elevated && "stamp-shadow",
        className
      )}
    >
      {children}
    </Component>
  );
}
