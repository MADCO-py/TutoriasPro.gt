import { cn } from "@/lib/utils";

// En lugar de foto, cada tutor tiene un monograma con sus iniciales
export function Initials({ name, className }: { name: string; className?: string }) {
  const ini = name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  return (
    <span className={cn("flex shrink-0 items-center justify-center rounded-full bg-brand font-semibold text-white", className)}>
      {ini}
    </span>
  );
}
