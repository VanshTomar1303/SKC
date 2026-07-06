import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "glass hover-glow rounded-2xl p-6 sm:p-8",
        className
      )}
    >
      {children}
    </div>
  );
}
