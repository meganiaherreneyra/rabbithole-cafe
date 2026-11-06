import { describe, expect, it } from "vitest";
import { MENU } from "@/components/site/cafe-data";
import { filterCategory, menuItemTags } from "@/components/site/menu-tags";

const find = (name: string) => MENU.flatMap((c) => c.groups.flatMap((g) => g.items)).find((i) => i.name === name)!;

describe("menu tags derive from existing copy", () => {
  it("Matcha Latte is hot/iced, matcha, unsweetened", () => {
    expect(menuItemTags(find("Matcha Latte"))).toEqual(["Hot", "Iced", "Matcha", "Unsweetened"]);
  });
  it("Sparkling Citrus Matcha is iced only", () => {
    expect(menuItemTags(find("Sparkling Citrus Matcha"))).not.toContain("Hot");
  });
  it("Oat Caffe Latte is tagged oat", () => {
    expect(menuItemTags(find("Oat Caffe Latte"))).toContain("Oat");
  });
  it("fusion dishes get no drink tags", () => {
    expect(menuItemTags(find("Malayan Curry"))).toEqual([]);
  });
  it("search with no match returns no groups", () => {
    expect(filterCategory(MENU[0]!, "zzzz", [])).toEqual([]);
  });
  it("search finds by description", () => {
    const r = filterCategory(MENU[0]!, "jack fruit", []);
    expect(r.flatMap((g) => g.items.map((i) => i.name))).toEqual(["Manual-Brewed Barako"]);
  });
});
