import { useState } from "react";
import { Clock, UtensilsCrossed } from "lucide-react";
import { MENU } from "./cafe-data";
import { SectionHeading } from "./SignaturesSection";

export function MenuSection() {
  const [active, setActive] = useState(MENU[0].id);
  const category = MENU.find((c) => c.id === active) ?? MENU[0];

  return (
    <section id="menu" className="border-t border-border bg-card/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="The clipboard menu"
          title="Everything we brew, whisk & plate"
          blurb="Transcribed from the menus on our counter. Prices in Philippine pesos, inclusive of service."
        />
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mb-12 flex flex-wrap gap-2"
        >
          {MENU.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={c.id === active}
              onClick={() => setActive(c.id)}
              className={`rounded-sm border px-4 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.15em] transition-colors ${
                c.id === active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" aria-label={category.label}>
          {category.note ? (
            <p className="mb-10 border-l-2 border-accent pl-4 font-sans text-xs uppercase tracking-[0.12em] text-muted-foreground">
              {category.note}
            </p>
          ) : null}
          <div className="space-y-14">
            {category.groups.map((g) => (
              <div key={g.group} className="grid gap-8 md:grid-cols-[220px_1fr]">
                <div>
                  <h3 className="flex items-start gap-2 font-display text-2xl font-semibold tracking-tight">
                    {g.id === undefined ? null : null}
                    <span>
                      {g.group}
                      {g.group.includes("Fusion") || g.group.includes("Noodles") || g.group.includes("Rice") || g.group.includes("Snacks") ? (
                        <UtensilsCrossed className="ml-1 inline h-4 w-4 text-accent" aria-hidden />
                      ) : null}
                    </span>
                  </h3>
                  {g.prep ? (
                    <p className="mt-2 inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" aria-hidden />
                      {g.prep}
                    </p>
                  ) : null}
                </div>
                <ul className="divide-y divide-border">
                  {g.items.map((item) => (
                    <li key={item.name} className="py-5 first:pt-0">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="font-display text-lg font-semibold tracking-tight">{item.name}</h4>
                        <span className="shrink-0 font-display text-lg text-accent">₱{item.price}</span>
                      </div>
                      {item.desc ? (
                        <p className="mt-1.5 max-w-xl font-sans text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                      ) : null}
                      {item.prep ? (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                          <Clock className="h-3 w-3" aria-hidden />
                          {item.prep}
                        </p>
                      ) : null}
                      {item.variants ? (
                        <ul className="mt-3 space-y-1.5">
                          {item.variants.map((v) => (
                            <li key={v.name} className="flex items-baseline justify-between gap-4 font-sans text-sm">
                              <span className="text-foreground/85">{v.name}</span>
                              <span className="shrink-0 text-accent">₱{v.price}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
