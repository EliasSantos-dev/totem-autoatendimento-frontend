import { describe, expect, it } from "vitest";
import { formatAddonPrice, formatBRL } from "./format";

describe("formatBRL", () => {
  it("usa vírgula e duas casas", () => {
    expect(formatBRL(24.99)).toBe("R$ 24,99");
    expect(formatBRL(30)).toBe("R$ 30,00");
  });
  it("separa milhar com ponto", () => {
    expect(formatBRL(1234.5)).toBe("R$ 1.234,50");
  });
});

describe("formatAddonPrice", () => {
  it("prefixa com +", () => {
    expect(formatAddonPrice(6)).toBe("+ R$ 6,00");
  });
});
