import { cn, initials } from "@/lib/utils";

const palette = [
  "bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300",
  "bg-firouzeh-100 text-firouzeh-700 dark:bg-firouzeh-950 dark:text-firouzeh-300",
  "bg-saffron-100 text-saffron-700 dark:bg-saffron-950 dark:text-saffron-300",
  "bg-anar-100 text-anar-700 dark:bg-anar-950 dark:text-anar-300",
];

function hash(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function Avatar({ name, className }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-full text-xs font-bold",
        palette[hash(name) % palette.length],
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}
