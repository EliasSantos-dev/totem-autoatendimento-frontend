import { describe, expect, it } from "vitest";
import { applyKey } from "./keyboard";

describe("applyKey", () => {
  it("acrescenta caractere", () => {
    expect(applyKey("AB", "C", 5)).toBe("ABC");
  });
  it("apaga com BACKSPACE (e não quebra no vazio)", () => {
    expect(applyKey("ABC", "BACKSPACE", 5)).toBe("AB");
    expect(applyKey("", "BACKSPACE", 5)).toBe("");
  });
  it("respeita o tamanho máximo", () => {
    expect(applyKey("ABCDE", "F", 5)).toBe("ABCDE");
  });
  it("espaço só entre palavras", () => {
    expect(applyKey("ANA", "SPACE", 10)).toBe("ANA ");
    expect(applyKey("", "SPACE", 10)).toBe("");
    expect(applyKey("ANA ", "SPACE", 10)).toBe("ANA ");
  });
});
