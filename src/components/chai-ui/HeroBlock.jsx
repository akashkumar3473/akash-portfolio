import { Button } from "./Button";
import "../../styles/hero.css";

// Adapted from the ChaiUI registry Hero for this app's CSS and existing media.
export function HeroBlock({ id, badge, title, children, primary, secondary, media, profiles }) {
  return (
    <section id={id} className="chai-hero" aria-labelledby="hero-title">
      <div className={media ? "chai-hero-layout" : "chai-hero-layout chai-hero-centered"}>
        <div className="chai-hero-copy">
          {badge && <span className="chai-hero-badge">{badge}</span>}
          <h1 id="hero-title">{title}</h1>
          {children && <p className="chai-hero-lead">{children}</p>}

          {(primary || secondary) && (
            <div className="chai-hero-actions">
              {primary && <HeroAction action={primary} variant="solid" />}
              {secondary && <HeroAction action={secondary} variant="outline" />}
            </div>
          )}
          {profiles}
        </div>
        {media && <div className="chai-hero-media hero-portrait">{media}</div>}
      </div>
    </section>
  );
}

function HeroAction({ action, variant }) {
  const external = action.external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <Button asChild variant={variant} size="lg" iconRight={null} className="chai-hero-cta">
      <a href={action.href} {...external}>{action.label}</a>
    </Button>
  );
}
