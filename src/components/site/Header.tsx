import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { CAFE, LOGO_URL } from "./cafe-data";

const NAV = [
  { label: "Signatures", href: "#signatures" },
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
  { label: "Reserve", href: "#reserve" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <img
            src={LOGO_URL}
            alt={`${CAFE.name} logo — white rabbit on ink`}
            className="h-10 w-10 shrink-0 rounded-sm object-cover"
          />
          <span className="min-w-0 leading-tight">
            <span className="block font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
              Coffee + Design
            </span>
            <span className="block truncate font-display text-lg font-semibold tracking-tight">
              Rabbit Hole
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <Link
          to={CAFE.directionsUrl}
          className="inline-flex items-center gap-2 rounded-sm border border-border px-3 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-secondary sm:px-4"
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden />
          <span className="hidden sm:inline">Get directions</span>
          <span className="sm:hidden">Directions</span>
        </Link>
      </div>
    </header>
  );
}
