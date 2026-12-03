import { cn } from "@/lib/cn";

type PinnedNoteProps = {
  children: React.ReactNode;
  className?: string;
  rotation?: number;
  tapeColor?: "gold" | "navy";
};

export function PinnedNote({
  children,
  className,
  rotation = 1,
  tapeColor = "gold",
}: PinnedNoteProps) {
  return (
    <div style={{ transform: `rotate(${rotation}deg)` }} className={cn("inline-block", className)}>
      <div
        className={cn(
          "w-6 h-3 mx-auto -mb-1.5 relative z-10 rounded-sm",
          tapeColor === "gold" ? "bg-secondary-fixed" : "bg-primary"
        )}
      />
      <div className="bg-surface-container-lowest p-6 rounded-md stamp-shadow">
        {children}
      </div>
    </div>
  );
}
