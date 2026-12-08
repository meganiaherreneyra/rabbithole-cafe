import { ExternalLink, Star } from "lucide-react";
import { CAFE } from "./cafe-data";
import { SectionHeading } from "./SignaturesSection";

const REVIEW_EXCERPTS = [
  {
    author: "ct",
    context: "Local Guide",
    quote: "…I ended up ordering the Caffe Bombon instead, and it did not disappoint. It was well-balanced and not too sweet.",
  },
  {
    author: "Tagasubok",
    context: "Local Guide",
    quote: "This cozy coffee shop, with its wooden furniture and cement walls, gives off a modern rustic vibe. It offers different table setups for various needs, including small round tables that can seat up to two and are ideal for working…",
  },
  {
    author: "Julianna Santos",
    context: "Google reviewer",
    quote: "We ordered their signature drink iced limasawa for 185 pesos and their hot vietnamese ca phe sua for only 135. The drinks are okay naman for us only if you prefer the strong caffeine side…",
  },
];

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
        <div className="mt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-border pb-3">
            <h3 className="font-display text-2xl font-semibold tracking-tight">From Google Maps</h3>
            <a href={CAFE.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              Read all reviews <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {REVIEW_EXCERPTS.map((review) => (
              <article key={review.author} className="flex flex-col border border-border bg-card/60 p-5">
                <div className="flex items-center gap-1" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-3.5 w-3.5 fill-accent text-accent" aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 font-sans text-sm leading-relaxed text-foreground/90">“{review.quote}”</blockquote>
                <p className="mt-5 border-t border-border pt-3 font-sans text-xs font-semibold">
                  {review.author}<span className="font-normal text-muted-foreground"> · {review.context} · Google Maps</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
