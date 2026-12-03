import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

// Adapted from the ChaiUI outlined metadata chip.
const chipVariants = cva(
  "inline-flex items-center gap-1 rounded border border-solid px-2 py-0.5 text-xs leading-4 whitespace-nowrap",
  {
    variants: {
      tone: {
        default: "border-border text-muted-foreground",
        success: "border-green-600/30 text-green-700 dark:border-green-400/30 dark:text-green-300",
        danger: "border-red-600/30 text-red-700 dark:border-red-400/30 dark:text-red-300",
        special: "border-purple-600/30 text-purple-700 dark:border-purple-400/30 dark:text-purple-300",
      },
    },
    defaultVariants: { tone: "default" },
  }
);

export function Chip({ className, tone, ...props }) {
  return <span data-slot="chip" className={cn(chipVariants({ tone }), className)} {...props} />;
}
