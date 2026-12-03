import { cn } from "../../lib/utils";

// ChaiUI's listing card can wrap a semantic article.
export function Card({ as: Component = "div", className, ...props }) {
  return (
    <Component
      data-slot="card"
      className={cn("card-chai group relative flex flex-col overflow-hidden text-card-foreground", className)}
      {...props}
    />
  );
}

export function CardMedia({ className, ...props }) {
  return (
    <div
      data-slot="card-media"
      className={cn(
        "relative aspect-video w-full shrink-0 overflow-hidden [&>img]:size-full [&>img]:object-cover motion-safe:[&>img]:transition-transform motion-safe:[&>img]:duration-300 motion-safe:group-hover:[&>img]:scale-[1.03]",
        className
      )}
      {...props}
    />
  );
}

export function CardBody({ className, ...props }) {
  return (
    <div
      data-slot="card-body"
      className={cn("flex min-w-0 flex-1 flex-col gap-2 p-4", className)}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }) {
  return (
    <h3
      data-slot="card-title"
      className={cn("font-montserrat text-lg leading-snug font-semibold text-foreground", className)}
      {...props}
    />
  );
}

export function CardText({ className, ...props }) {
  return (
    <p
      data-slot="card-text"
      className={cn("text-sm leading-relaxed text-muted-foreground", className)}
      {...props}
    />
  );
}

export function CardFooter({ className, ...props }) {
  return (
    <div
      data-slot="card-footer"
      className={cn("mt-auto flex flex-wrap items-center gap-3 pt-3", className)}
      {...props}
    />
  );
}
