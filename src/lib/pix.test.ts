import { describe, expect, it } from "vitest";
import { qrSource } from "./pix";

describe("qrSource", () => {
  it("usa a data URL do backend como está", () => {
    expect(qrSource({ encodedImage: "data:image/png;base64,AAA" })).toBe(
      "data:image/png;base64,AAA",
    );
  });
  it("prefixa base64 cru", () => {
    expect(qrSource({ encodedImage: "AAA" })).toBe("data:image/png;base64,AAA");
  });
  it("cai para o gerador externo só com o payload", () => {
    expect(qrSource({ payload: "000201 x" })).toBe(
      "https://api.qrserver.com/v1/create-qr-code/?size=540x540&data=000201%20x",
    );
  });
  it("null sem dados", () => {
    expect(qrSource(undefined)).toBeNull();
    expect(qrSource({})).toBeNull();
  });
});
