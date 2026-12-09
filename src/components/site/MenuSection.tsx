import { useMemo, useState } from "react";
import { ChevronRight, Clock, Search, X } from "lucide-react";
import { CAFE_PHOTOS, MENU, type MenuItem } from "./cafe-data";
import { SectionHeading } from "./SignaturesSection";
import { categoryTags, filterCategory, menuItemTags, type MenuTag } from "./menu-tags";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import { PhotoImage } from "./PhotoImage";

type Selected = { item: MenuItem; group: string; groupPrep?: string | undefined; category: string; note?: string | undefined };

export function MenuSection() {
  const [active, setActive] = useState<string>(MENU[0]!.id);
  const [query, setQuery] = useState("");
  const [tags, setTags] = useState<MenuTag[]>([]);
  const [selected, setSelected] = useState<Selected | null>(null);
  const isMobile = useIsMobile();
  const searching = query.trim().length > 0;

  const category = MENU.find((c) => c.id === active) ?? MENU[0]!;
  const available = useMemo(
    () => (searching ? Array.from(new Set(MENU.flatMap(categoryTags))) : categoryTags(category)),
    [category, searching],
  );
  const results = useMemo(
    () =>
      (searching ? MENU : [category])
        .map((c) => ({ cat: c, groups: filterCategory(c, query, tags) }))
        .filter((r) => r.groups.length > 0),
    [category, query, tags, searching],
  );
  const count = results.reduce((n, r) => n + r.groups.reduce((m, g) => m + g.items.length, 0), 0);

  const toggle = (t: MenuTag) => setTags((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));
  const pick = (id: string) => {
    setActive(id);
    setTags([]);
    setQuery("");
  };

  return (
    <section id="menu" className="relative border-t border-border bg-card/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="The clipboard menu"
          title="Everything we brew, whisk & plate"
          blurb="Transcribed from the menus on our counter. Prices in Philippine pesos, inclusive of service."
        />

        <div className="mb-8 flex flex-wrap items-start gap-3 sm:gap-4">
          <figure className="w-[calc(50%-0.375rem)] max-w-[308px] overflow-hidden rounded-sm border border-border">
            <PhotoImage src={CAFE_PHOTOS.litRabbitSign} alt="Rabbit Hole rabbit sign set into the café's wooden shelves" width={308} height={379} className="block h-auto w-full" />
          </figure>
          <figure className="w-[calc(50%-0.375rem)] max-w-[308px] overflow-hidden rounded-sm border border-border">
            <PhotoImage src={CAFE_PHOTOS.serviceCounter} alt="Service counter and display inside Coffee + Design Rabbit Hole" width={308} height={385} className="block h-auto w-full" />
          </figure>
        </div>

        <div className="grid gap-8 lg:grid-cols-[220px_1fr] lg:gap-12">
          <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <p className="mb-3 hidden font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground lg:block">
              Categories
            </p>
            <div
              role="tablist"
              aria-label="Menu categories"
              className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
            >
              {MENU.map((c) => {
                const on = c.id === active && !searching;
                return (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={on}
                    onClick={() => pick(c.id)}
                    className={`group flex shrink-0 items-center justify-between gap-3 rounded-md border px-4 py-2.5 text-left font-sans text-[11px] font-bold uppercase tracking-[0.15em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      on
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                    }`}
                  >
                    {c.label}
                    <ChevronRight className="hidden h-3.5 w-3.5 opacity-60 lg:block" aria-hidden />
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="min-w-0">
            <div className="mb-6 flex flex-col gap-4">
              <label className="relative block">
                <span className="sr-only">Search the menu</span>
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search all drinks & dishes — e.g. einspänner, curry, oat"
                  className="w-full rounded-md border border-input bg-background/60 py-3 pl-10 pr-10 font-sans text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1.5 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : null}
              </label>
              {available.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by format">
                  {available.map((t) => {
                    const on = tags.includes(t);
                    return (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(t)}
                        className={`rounded-full border px-3 py-1.5 font-sans text-[11px] font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          on ? "border-accent bg-accent text-accent-foreground" : "border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                  {tags.length ? (
                    <button type="button" onClick={() => setTags([])} className="ml-1 font-sans text-[11px] text-muted-foreground underline underline-offset-4 hover:text-foreground">
                      Clear filters
                    </button>
                  ) : null}
                </div>
              ) : null}
              <p className="font-sans text-xs text-muted-foreground" aria-live="polite">
                {searching ? `${count} result${count === 1 ? "" : "s"} across the whole menu` : `${count} item${count === 1 ? "" : "s"} in ${category.label}`}
              </p>
            </div>

            {!searching && category.note ? (
              <p className="mb-10 border-l-2 border-accent pl-4 font-sans text-xs uppercase tracking-[0.12em] text-muted-foreground">
                {category.note}
              </p>
            ) : null}

            {results.length === 0 ? (
              <div className="rounded-lg border border-dashed border-border px-6 py-14 text-center">
                <p className="font-display text-2xl">Nothing down this hole.</p>
                <p className="mt-2 font-sans text-sm text-muted-foreground">No items match{query ? ` “${query}”` : ""}{tags.length ? ` with ${tags.join(" + ")}` : ""}.</p>
                <button
                  type="button"
                  onClick={() => { setQuery(""); setTags([]); }}
                  className="mt-5 rounded-md border border-border px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.15em] hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Reset search
                </button>
              </div>
            ) : (
              <div role="tabpanel" aria-label={searching ? "Search results" : category.label} className="space-y-14">
                {results.map(({ cat, groups }) => (
                  <div key={cat.id} className="space-y-12">
                    {searching ? <p className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-accent">{cat.label}</p> : null}
                    {groups.map((g) => (
                      <div key={g.group}>
                        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
                          <h3 className="font-display text-2xl font-semibold tracking-tight">{g.group}</h3>
                          {g.prep ? (
                            <p className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                              <Clock className="h-3.5 w-3.5" aria-hidden />
                              {g.prep}
                            </p>
                          ) : null}
                        </div>
                        <ul className="grid gap-3 sm:grid-cols-2">
                          {g.items.map((item) => {
                            const itemTags = menuItemTags(item);
                            return (
                              <li key={item.name}>
                                <button
                                  type="button"
                                  onClick={() => setSelected({ item, group: g.group, groupPrep: g.prep, category: cat.label, note: cat.note })}
                                  className="group flex h-full w-full flex-col rounded-lg border border-border bg-background/40 p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-background/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transform-none"
                                >
                                  <span className="flex w-full items-baseline justify-between gap-4">
                                    <span className="font-display text-lg font-semibold leading-snug tracking-tight">{item.name}</span>
                                    <span className="shrink-0 font-display text-lg text-accent">₱{item.price}</span>
                                  </span>
                                  {item.desc ? (
                                    <span className="mt-1.5 line-clamp-2 font-sans text-sm leading-relaxed text-muted-foreground">{item.desc}</span>
                                  ) : null}
                                  <span className="mt-auto flex flex-wrap items-center gap-1.5 pt-3">
                                    {itemTags.slice(0, 4).map((t) => (
                                      <span key={t} className="rounded-full bg-secondary px-2 py-0.5 font-sans text-[10px] font-semibold text-secondary-foreground/80">{t}</span>
                                    ))}
                                    {item.variants ? <span className="font-sans text-[10px] text-muted-foreground">+{item.variants.length} option{item.variants.length > 1 ? "s" : ""}</span> : null}
                                    <span className="ml-auto font-sans text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground transition-colors group-hover:text-foreground">Details →</span>
                                  </span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent side={isMobile ? "bottom" : "right"} className="max-h-[88svh] overflow-y-auto border-border bg-card text-card-foreground sm:max-w-md">
          {selected ? (
            <>
              <SheetHeader className="text-left">
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-accent">
                  {selected.category} · {selected.group}
                </p>
                <SheetTitle className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground">{selected.item.name}</SheetTitle>
                <SheetDescription className="font-display text-2xl text-accent">₱{selected.item.price}</SheetDescription>
              </SheetHeader>
              <div className="space-y-6 pb-8">
                {selected.item.desc ? <p className="font-sans text-sm leading-relaxed text-foreground/85">{selected.item.desc}</p> : null}
                {selected.item.prep ?? selected.groupPrep ? (
                  <p className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    <Clock className="h-4 w-4" aria-hidden /> Prep {selected.item.prep ?? selected.groupPrep}
                  </p>
                ) : null}
                {menuItemTags(selected.item).length ? (
                  <div className="flex flex-wrap gap-1.5">
                    {menuItemTags(selected.item).map((t) => (
                      <span key={t} className="rounded-full border border-border px-2.5 py-1 font-sans text-[11px] font-semibold">{t}</span>
                    ))}
                  </div>
                ) : null}
                {selected.item.variants ? (
                  <div>
                    <p className="mb-2 font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">Options</p>
                    <ul className="divide-y divide-border rounded-md border border-border">
                      {selected.item.variants.map((v) => (
                        <li key={v.name} className="flex items-baseline justify-between gap-4 px-3 py-2.5 font-sans text-sm">
                          <span>{v.name}</span>
                          <span className="shrink-0 text-accent">₱{v.price}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {selected.note ? (
                  <div>
                    <p className="mb-2 font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">Add-ons for this category</p>
                    <p className="border-l-2 border-accent pl-3 font-sans text-xs uppercase tracking-[0.12em] text-muted-foreground">{selected.note}</p>
                  </div>
                ) : null}
                <a href="#reserve" onClick={() => setSelected(null)} className="inline-flex w-full items-center justify-center rounded-md bg-primary px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.15em] text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  Ask about this item
                </a>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </section>
  );
}
