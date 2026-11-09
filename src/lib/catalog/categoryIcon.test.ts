import { describe, expect, it } from "vitest";
import { Candy, CupSoda, Layers, Package, Sandwich, Zap } from "lucide-react";
import { categoryIcon } from "./categoryIcon";

describe("categoryIcon", () => {
  it.each([
    ["Linha Saiyajin (smash)", Zap],
    ["xtreme combos", Package],
    ["Bebidas xtreme", CupSoda],
    ["Smash duplo", Layers],
    ["Bomboniere", Candy],
    ["Diversos", Sandwich],
  ])("%s", (name, icon) => {
    expect(categoryIcon(name)).toBe(icon);
  });
});
