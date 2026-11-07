import { useEffect, useState } from "react";
import { ArrowUp, BookOpen, CalendarCheck, MapPin } from "lucide-react";
import { CAFE } from "./cafe-data";

export function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 800);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const item = "flex flex-1 flex-col items-center gap-1 py-2.5 font-sans text-[10px] font-bold uppercase tracking-[0.15em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <>
      <a
        href="#top"
        aria-label="Back to top"
        className={`fixed bottom-20 right-4 z-40 rounded-full border border-border bg-card/90 p-3 shadow-lg backdrop-blur transition-opacity hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:bottom-6 ${show ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <ArrowUp className="h-4 w-4" />
      </a>
      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
        <a href="#menu" className={item}><BookOpen className="h-4 w-4" aria-hidden />Menu</a>
        <a href={CAFE.directionsUrl} target="_blank" rel="noreferrer" className={item}><MapPin className="h-4 w-4" aria-hidden />Directions</a>
        <a href="#reserve" className={`${item} text-accent`}><CalendarCheck className="h-4 w-4" aria-hidden />Reserve</a>
      </nav>
    </>
  );
}
