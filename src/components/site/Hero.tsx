import { ArrowDown, Clock, MapPin, Star } from "lucide-react";
import { CAFE, STOREFRONT_URL } from "./cafe-data";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[92vh] items-end overflow-hidden pt-16">
      <img
        src={STOREFRONT_URL}
        alt="The Coffee + Design Rabbit Hole storefront at night in BF Resort Village, Las Piñas"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-overlay to-transparent" />
      <div className="relative mx-auto w-full max-w-6xl px-4 pb-14 pt-24 sm:px-6">
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
          {CAFE.tagline}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          Fall down the
          <br />
          Rabbit Hole.
        </h1>
        <p className="mt-5 max-w-xl font-sans text-base leading-relaxed text-foreground/85 sm:text-lg">
          A specialty coffee &amp; tea curiosity shop in BF Resort Village, Las Piñas —
          ceremonial Uji matcha, single-origin Davao cacao, and Japanese kissaten-style
          fusion dishes, brewed and plated with care.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.15em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            See the menu
            <ArrowDown className="h-4 w-4" aria-hidden />
          </a>
          <a
            href={CAFE.directionsUrl}
            className="inline-flex items-center gap-2 rounded-sm border border-border bg-background/40 px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.15em] text-foreground backdrop-blur-sm transition-colors hover:bg-secondary"
          >
            <MapPin className="h-4 w-4" aria-hidden />
            Get directions
          </a>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-xs text-foreground/80">
          <span className="inline-flex items-center gap-1.5">
            <Star className="h-4 w-4 fill-accent text-accent" aria-hidden />
            <strong className="font-bold text-foreground">{CAFE.rating.toFixed(1)}</strong>
            on Google Maps
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4" aria-hidden />
            {CAFE.hoursNote}
          </span>
        </div>
      </div>
    </section>
  );
}
