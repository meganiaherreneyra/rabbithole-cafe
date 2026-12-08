import { useEffect, useState } from "react";
import { MapPin, Menu as MenuIcon } from "lucide-react";
import { CAFE, LOGO_URL } from "./cafe-data";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { PhotoImage } from "./PhotoImage";

const NAV = [
  { label: "Signatures", href: "#signatures" },
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
  { label: "Reserve", href: "#reserve" },
];

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = NAV.map((n) => document.querySelector(n.href)).filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function Header() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <PhotoImage src={LOGO_URL} alt={`${CAFE.name} logo — white rabbit on ink`} loading="eager" fallbackIconOnly className="h-10 w-10 shrink-0 rounded-md object-cover" />
          <span className="min-w-0 leading-tight">
            <span className="block font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">Coffee + Design</span>
            <span className="block truncate font-display text-lg font-semibold tracking-tight">Rabbit Hole</span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              aria-current={active === n.href ? "true" : undefined}
              className={`relative py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                active === n.href ? "text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-accent" : "text-muted-foreground"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={CAFE.directionsUrl} target="_blank" rel="noreferrer" aria-label="Get directions" className="hidden items-center gap-2 rounded-md border border-border px-3 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.15em] hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:inline-flex">
            <MapPin className="h-3.5 w-3.5" aria-hidden /> Get directions
          </a>
          <a href="#menu" className="rounded-md bg-primary px-3 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.15em] text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-4">
            See the menu
          </a>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button aria-label="Open navigation" className="rounded-md border border-border p-2 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden">
                <MenuIcon className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 border-border bg-card text-card-foreground">
              <SheetTitle className="px-4 pt-6 font-display text-2xl">Down the hole</SheetTitle>
              <nav className="flex flex-col px-4" aria-label="Mobile">
                {NAV.map((n) => (
                  <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-border py-4 font-sans text-sm font-semibold uppercase tracking-[0.2em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    {n.label}
                  </a>
                ))}
                <a href={CAFE.directionsUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 font-sans text-sm text-accent">
                  <MapPin className="h-4 w-4" aria-hidden /> Get directions
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
