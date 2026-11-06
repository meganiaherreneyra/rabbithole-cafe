import type { MenuCategory, MenuItem } from "./cafe-data";

/** Labels are derived only from words already present in the menu copy — never invented. */
export const MENU_TAGS = ["Hot", "Iced", "Oat", "Dairy", "Soy", "Matcha", "Cacao", "Unsweetened", "Sweetened"] as const;
export type MenuTag = (typeof MENU_TAGS)[number];

function text(item: MenuItem) {
  return [item.name, item.desc ?? "", ...(item.variants ?? []).map((v) => v.name)].join(" ");
}

export function menuItemTags(item: MenuItem): MenuTag[] {
  const t = text(item);
  const tags = new Set<MenuTag>();
  if (/\bhot\s*\/\s*iced\b/i.test(t)) { tags.add("Hot"); tags.add("Iced"); }
  if ((item.variants ?? []).some((v) => /^hot\b/i.test(v.name))) tags.add("Hot");
  if (/\biced\b/i.test(t)) tags.add("Iced");
  if (/\boat\b|oatside/i.test(t)) tags.add("Oat");
  if (/\bdairy\b|full[- ]cream/i.test(t)) tags.add("Dairy");
  if (/\bsoy\b/i.test(t)) tags.add("Soy");
  if (/matcha/i.test(t)) tags.add("Matcha");
  if (/cacao|cocoa|mocha/i.test(t)) tags.add("Cacao");
  if (/\bunsweetened\b/i.test(t)) tags.add("Unsweetened");
  else if (/\b(lightly )?sweetened\b/i.test(t)) tags.add("Sweetened");
  return MENU_TAGS.filter((x) => tags.has(x));
}

export function matchesQuery(item: MenuItem, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [item.name, item.desc ?? ""].join(" ").toLowerCase().includes(q);
}

export function filterCategory(cat: MenuCategory, query: string, active: MenuTag[]) {
  return cat.groups
    .map((g) => ({
      ...g,
      items: g.items.filter((i) => matchesQuery(i, query) && active.every((tag) => menuItemTags(i).includes(tag))),
    }))
    .filter((g) => g.items.length > 0);
}

export function categoryTags(cat: MenuCategory) {
  const all = new Set(cat.groups.flatMap((g) => g.items.flatMap(menuItemTags)));
  return MENU_TAGS.filter((t) => all.has(t));
}
