import { describe, expect, it } from "vitest";
import { isCpfComplete, maskCpf, onlyDigits } from "./cpf";

describe("onlyDigits", () => {
  it("remove tudo que não é dígito", () => {
    expect(onlyDigits("123.456.789-01")).toBe("12345678901");
  });
});

describe("maskCpf", () => {
  it("formata progressivamente", () => {
    expect(maskCpf("")).toBe("");
    expect(maskCpf("1234")).toBe("123.4");
    expect(maskCpf("1234567")).toBe("123.456.7");
    expect(maskCpf("1234567890")).toBe("123.456.789-0");
    expect(maskCpf("12345678901")).toBe("123.456.789-01");
  });
  it("corta em 11 dígitos", () => {
    expect(maskCpf("123.456.789-01999")).toBe("123.456.789-01");
  });
});

describe("isCpfComplete", () => {
  it("exige 11 dígitos", () => {
    expect(isCpfComplete("12345678901")).toBe(true);
    expect(isCpfComplete("123")).toBe(false);
  });
});
