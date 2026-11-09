import { describe, expect, it } from "vitest";
import { fill } from "./fill";

describe("fill", () => {
  it("substitui as variáveis", () => {
    expect(fill("{n} itens", { n: 3 })).toBe("3 itens");
    expect(fill("{name} adicionado!", { name: "Fase 1" })).toBe("Fase 1 adicionado!");
  });
  it("mantém o placeholder quando a variável não veio", () => {
    expect(fill("Oi {name}", {})).toBe("Oi {name}");
  });
});
