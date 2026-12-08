import { Facebook, Instagram, MapPin, Star } from "lucide-react";
import { CAFE, LOGO_URL } from "./cafe-data";
import { PhotoImage } from "./PhotoImage";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/60 py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <PhotoImage src={LOGO_URL} alt={`${CAFE.name} logo`} fallbackIconOnly className="h-12 w-12 rounded-sm object-cover" />
              <div className="leading-tight">
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                  Coffee + Design
                </p>
                <p className="font-display text-xl font-semibold tracking-tight">Rabbit Hole</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-muted-foreground">
              {CAFE.tagline}. A specialty coffee &amp; tea shop in BF Resort Village, Las Piñas —
              LGBTQ+ friendly and always curious.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={CAFE.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label={`${CAFE.name} on Facebook`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border transition-colors hover:bg-secondary"
              >
                <Facebook className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={CAFE.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label={`${CAFE.name} on Instagram`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border transition-colors hover:bg-secondary"
              >
                <Instagram className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Visit</h3>
            <p className="mt-4 flex items-start gap-2 font-sans text-sm leading-relaxed text-foreground/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              {CAFE.address}
            </p>
            <a
              href={CAFE.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block font-sans text-sm font-semibold text-accent underline-offset-4 hover:underline"
            >
              Get directions
            </a>
          </div>
          <div>
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Elsewhere</h3>
            <ul className="mt-4 space-y-2 font-sans text-sm">
              <li>
                <a href={CAFE.facebook} target="_blank" rel="noreferrer" className="text-foreground/85 underline-offset-4 hover:text-foreground hover:underline">
                  Facebook — {CAFE.shortName}
                </a>
              </li>
              <li>
                <a href={CAFE.instagram} target="_blank" rel="noreferrer" className="text-foreground/85 underline-offset-4 hover:text-foreground hover:underline">
                  Instagram — {CAFE.igHandle}
                </a>
              </li>
              <li>
                <a href={CAFE.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-foreground/85 underline-offset-4 hover:text-foreground hover:underline">
                  Google Maps
                  <Star className="h-3.5 w-3.5 text-accent" aria-hidden />
                  {CAFE.rating.toFixed(1)}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-6 font-sans text-xs text-muted-foreground">
          © {new Date().getFullYear()} {CAFE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
