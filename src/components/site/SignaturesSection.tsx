import { SIGNATURE_DRINKS } from "./cafe-data";

function SectionHeading({ kicker, title, blurb }: { kicker: string; title: string; blurb?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="font-sans text-[11px] font-bold uppercase tracking-[0.3em] text-accent">{kicker}</p>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {blurb ? <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">{blurb}</p> : null}
    </div>
  );
}

export { SectionHeading };

export function SignaturesSection() {
  return (
    <section id="signatures" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="Poured best"
          title="Signature best sellers"
          blurb="The six drinks that built the Rabbit Hole — pulled straight from our counter menu."
        />
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_DRINKS.map((d) => (
            <article key={d.name} className="group">
              <div className="overflow-hidden rounded-sm border border-border">
                <img
                  src={d.photo}
                  alt={`${d.name} — a Coffee + Design Rabbit Hole signature drink`}
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className="aspect-[4/5] w-full object-cover object-center transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-semibold tracking-tight">{d.name}</h3>
                <span className="font-display text-xl text-accent">₱{d.price}</span>
              </div>
              {d.note ? (
                <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{d.note}</p>
              ) : null}
              <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground">{d.blurb}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
