import { ExternalLink, Star } from "lucide-react";
import { CAFE } from "./cafe-data";
import { SectionHeading } from "./SignaturesSection";

export function ReviewsSection() {
  return (
    <section id="reviews" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="Word of mouth"
          title="Loved by the neighborhood"
          blurb="Guests rate us on Google — hop over to read every story, or leave one of your own after your visit."
        />
        <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
          <div className="rounded-sm border border-border bg-card px-8 py-8 text-center">
            <p className="font-display text-6xl font-semibold tracking-tight">{CAFE.rating.toFixed(1)}</p>
            <div className="mt-3 flex justify-center gap-1" aria-label={`Rated ${CAFE.rating} out of 5`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${i < Math.round(CAFE.rating) ? "fill-accent text-accent" : "text-muted-foreground/40"}`}
                  aria-hidden
                />
              ))}
            </div>
            <p className="mt-3 font-sans text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Google Maps rating
            </p>
          </div>
          <div className="rounded-sm border border-border bg-card p-8">
            <h3 className="font-display text-2xl font-semibold tracking-tight">A curious little corner of Las Piñas</h3>
            <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
              Tucked along Abel Nosce Street inside BF Resort Village, the Rabbit Hole pours
              ceremonial Uji matcha from Kyoto, single-origin cacao from Davao, and plates
              Japanese kissaten-style comfort food — all inside a cozy, design-forward space.
              LGBTQ+ friendly, and always up for a good conversation over coffee.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CAFE.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.15em] text-primary-foreground transition-opacity hover:opacity-90"
              >
                Read &amp; write reviews
                <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={CAFE.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-secondary"
              >
                See {CAFE.igHandle} on Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
