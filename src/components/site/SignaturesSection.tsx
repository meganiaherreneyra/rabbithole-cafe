import { ArrowDown } from "lucide-react";
import { CAFE_PHOTOS, SIGNATURE_DRINKS } from "./cafe-data";
import { Carrot } from "./Motifs";

function SectionHeading({ kicker, title, blurb }: { kicker: string; title: string; blurb?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="inline-flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
        <Carrot className="h-3.5 w-3.5 text-cherry" />
        {kicker}
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
      {blurb ? <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">{blurb}</p> : null}
    </div>
  );
}

export { SectionHeading };

export function SignaturesSection() {
  const [featured, ...rest] = SIGNATURE_DRINKS;
  return (
    <section id="signatures" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading kicker="Poured best" title="Signature best sellers" blurb="The six drinks that built the Rabbit Hole — pulled straight from our counter menu." />
          <a href="#menu" className="mb-10 inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.15em] hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Browse full menu <ArrowDown className="h-3.5 w-3.5" aria-hidden />
          </a>
        </div>

        <div className="mb-10 flex flex-wrap items-start gap-3 sm:gap-4">
          <figure className="w-[calc(50%-0.375rem)] max-w-[308px] overflow-hidden rounded-sm border border-border">
            <img src={CAFE_PHOTOS.counterRoom} alt="Coffee bar and wooden shelving inside Coffee + Design Rabbit Hole" width={308} height={362} loading="lazy" decoding="async" className="block h-auto w-full" />
          </figure>
          <figure className="w-[calc(50%-0.375rem)] max-w-[308px] overflow-hidden rounded-sm border border-border">
            <img src={CAFE_PHOTOS.cafeSeating} alt="Seating area and counter inside Coffee + Design Rabbit Hole" width={308} height={378} loading="lazy" decoding="async" className="block h-auto w-full" />
          </figure>
        </div>

        {featured ? (
          <article className="group mb-10 grid overflow-hidden rounded-xl border border-border bg-card md:max-h-[540px] md:grid-cols-2">
            <div className="relative overflow-hidden">
              <img src={featured.photo} alt={`${featured.name} — a Coffee + Design Rabbit Hole signature drink`} width={1024} height={1280} className="aspect-[4/5] h-full w-full object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-[1.03] md:aspect-auto" />
              <span className="absolute left-4 top-4 rounded-full bg-cherry px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-cherry-foreground">Day-one icon</span>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">No. 01 · Featured</p>
              <h3 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{featured.name}</h3>
              <p className="mt-2 font-display text-3xl text-accent">₱{featured.price}</p>
              {featured.note ? <p className="mt-3 font-sans text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{featured.note}</p> : null}
              <p className="mt-4 max-w-md font-sans text-base leading-relaxed text-foreground/85">{featured.blurb}</p>
            </div>
          </article>
        ) : null}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((d, i) => (
            <article key={d.name} className="group overflow-hidden rounded-xl border border-border bg-card/60 transition duration-300 hover:-translate-y-1 hover:border-foreground/30 focus-within:ring-2 focus-within:ring-ring motion-reduce:transform-none">
              <div className="relative overflow-hidden">
                <img src={d.photo} alt={`${d.name} — a Coffee + Design Rabbit Hole signature drink`} loading="lazy" width={1024} height={1280} className="aspect-[4/5] w-full object-cover object-center transition-transform duration-500 motion-safe:group-hover:scale-[1.04]" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-card to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-background/70 px-2.5 py-1 font-sans text-[10px] font-bold tracking-[0.2em] backdrop-blur">No. {String(i + 2).padStart(2, "0")}</span>
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold tracking-tight">{d.name}</h3>
                  <span className="font-display text-xl text-accent">₱{d.price}</span>
                </div>
                {d.note ? <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{d.note}</p> : null}
                <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground">{d.blurb}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
