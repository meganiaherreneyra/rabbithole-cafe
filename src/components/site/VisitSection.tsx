import { Clock, ExternalLink, MapPin, Navigation } from "lucide-react";
import { CAFE, CAFE_PHOTOS } from "./cafe-data";
import { SectionHeading } from "./SignaturesSection";
import { PhotoImage } from "./PhotoImage";

export function VisitSection() {
  return (
    <section id="visit" className="border-t border-border bg-card/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="Find us"
          title="Visit the Rabbit Hole"
          blurb="Follow the white rabbit to BF Resort Village — street parking nearby, and the smell of fresh espresso to guide you in."
        />
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <div className="rounded-sm border border-border bg-card p-6">
              <h3 className="flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                <MapPin className="h-4 w-4 text-accent" aria-hidden />
                Address
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed">{CAFE.address}</p>
              <p className="mt-2 font-sans text-sm text-muted-foreground">Plus code: {CAFE.plusCode}</p>
              <a
                href={CAFE.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.15em] text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Navigation className="h-4 w-4" aria-hidden />
                Get directions on Google Maps
              </a>
            </div>
            <div className="rounded-sm border border-border bg-card p-6">
              <h3 className="flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                <Clock className="h-4 w-4 text-accent" aria-hidden />
                Hours
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed">{CAFE.hoursNote}.</p>
              <a
                href={CAFE.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                Check today&apos;s hours on Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
            <figure className="max-w-[308px] overflow-hidden rounded-sm border border-border">
              <PhotoImage src={CAFE_PHOTOS.windowSeating} alt="Table seating by the front windows at Coffee + Design Rabbit Hole" width={308} height={310} className="block h-auto w-full" />
            </figure>
          </div>
          <div className="overflow-hidden rounded-sm border border-border bg-card">
            <iframe
              title={`Map showing the location of ${CAFE.name} in Las Piñas`}
              src={CAFE.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[420px] w-full border-0 lg:h-full lg:min-h-[520px]"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
