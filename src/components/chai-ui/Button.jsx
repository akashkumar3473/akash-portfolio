import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

// Adapted from the ChaiUI button registry item.
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap border-0 text-sm font-semibold no-underline outline-none motion-safe:transition-colors duration-200 focus-visible:ring-[3px] focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        soft: "rounded-md bg-primary text-primary-foreground hover:bg-primary/90",
        solid: "btn-asym bg-neutral-900 text-white hover:bg-black dark:bg-white dark:text-black dark:hover:bg-neutral-200",
        outline:
          "btn-asym-mirror border border-solid border-neutral-300 bg-transparent text-foreground hover:bg-neutral-100 dark:border-white/20 dark:hover:bg-white/10",
        muted:
          "rounded-md bg-neutral-200/65 font-montserrat text-neutral-700 hover:bg-neutral-200 dark:bg-white/10 dark:text-neutral-200 dark:hover:bg-white/15",
        ghost: "rounded-md text-foreground hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        danger: "rounded-md bg-red-700 text-white hover:bg-red-800 dark:bg-red-700 dark:hover:bg-red-800",
      },
      size: {
        sm: "h-9 gap-1.5 px-3",
        md: "h-10 px-4",
        lg: "h-11 px-6",
        icon: "size-10",
      },
    },
    defaultVariants: { variant: "soft", size: "md" },
  }
);

export function Button({
  asChild = false,
  type = "button",
  className,
  variant,
  size,
  iconRight,
  children,
  ...props
}) {
  const Component = asChild ? Slot : "button";

  return (
    <Component
      data-slot="button"
      type={asChild ? undefined : type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      <Slottable>{children}</Slottable>
      {iconRight && (
        <span aria-hidden="true" className="-ml-0.5 inline-flex">
          {iconRight}
        </span>
      )}
    </Component>
  );
}
