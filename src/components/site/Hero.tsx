import { ArrowDown, Clock, MapPin, Star } from "lucide-react";
import { CAFE, CAFE_PHOTOS, LOGO_URL } from "./cafe-data";
import { DottedPath, RotatingSeal } from "./Motifs";
import { PhotoImage } from "./PhotoImage";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[92vh] items-end overflow-hidden pt-16">
      <PhotoImage
        src={CAFE_PHOTOS.storefrontSign}
        alt="The Coffee + Design Rabbit Hole storefront sign above the café entrance"
        width={308}
        height={310}
        loading="eager"
        fetchPriority="high"
        className="absolute inset-x-0 top-16 mx-auto h-[310px] w-full max-w-[308px] object-contain object-center lg:inset-y-auto lg:left-auto lg:right-16 lg:top-1/2 lg:mx-0 lg:h-[310px] lg:w-[308px] lg:-translate-y-1/2"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-background/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" />
      <div className="absolute right-6 top-24 z-10 hidden sm:block lg:right-16"><RotatingSeal logo={LOGO_URL} /></div>
      <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-24 sm:px-6 lg:pr-[28rem]">
        <div className="rise inline-flex items-center gap-3 rounded-full border border-border bg-background/60 px-3.5 py-1.5 font-sans text-xs backdrop-blur-md">
          <span className="inline-flex items-center gap-1.5">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" aria-hidden />
            <strong className="font-bold">{CAFE.rating.toFixed(1)}</strong>
            <span className="text-foreground/75">Google Maps</span>
          </span>
          <span className="h-3 w-px bg-border" aria-hidden />
          <span className="inline-flex items-center gap-1.5 text-foreground/85">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Opens 11:30 AM
          </span>
        </div>
        <p className="rise rise-1 mt-6 font-sans text-[11px] font-bold uppercase tracking-[0.3em] text-accent">{CAFE.tagline}</p>
        <h1 className="rise rise-2 mt-4 max-w-3xl font-display text-5xl font-semibold leading-[0.98] tracking-tight sm:text-7xl">
          Fall down the
          <br />
          <em className="font-normal italic text-cherry">Rabbit Hole.</em>
        </h1>
        <DottedPath className="rise rise-2 mt-5 h-6 w-64 text-foreground/50 sm:w-96" />
        <p className="rise rise-3 mt-4 max-w-xl font-sans text-base leading-relaxed text-foreground/85 sm:text-lg">
          A specialty coffee &amp; tea curiosity shop in BF Resort Village, Las Piñas —
          ceremonial Uji matcha, single-origin Davao cacao, and Japanese kissaten-style
          fusion dishes, brewed and plated with care.
        </p>
        <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-3">
          <a href="#menu" className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.15em] text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            See the menu
            <ArrowDown className="h-4 w-4" aria-hidden />
          </a>
          <a href={CAFE.directionsUrl} className="inline-flex items-center gap-2 rounded-md border border-border bg-background/40 px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.15em] text-foreground backdrop-blur-sm transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <MapPin className="h-4 w-4" aria-hidden />
            Get directions
          </a>
        </div>
        <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-xs text-foreground/80">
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
