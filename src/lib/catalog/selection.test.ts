import { describe, expect, it } from "vitest";
import {
  addonsTotal,
  buildGroups,
  chooseOption,
  groupCount,
  hasRequired,
  missingGroups,
  qtyOf,
  selectSingle,
  stepAddon,
} from "./selection";
import type { Addon, Group } from "./types";

const opt = (id: string, group: string, min: number, max: number, price = 0): Addon => ({
  id: `100.${id}`,
  name: `Op${id}`,
  price,
  group,
  min,
  max,
});
const mSim = opt("1", "Maionese", 1, 1);
const mNao = opt("2", "Maionese", 1, 1);
const bacon = opt("3", "Extras", 0, 2, 6);
const ovo = opt("4", "Extras", 0, 2, 2);
const groups = buildGroups("100", [bacon, ovo, mSim, mNao]);
const [maionese, extras] = groups;

describe("buildGroups", () => {
  it("obrigatórios primeiro", () => {
    expect(groups.map((g) => g.name)).toEqual(["Maionese", "Extras"]);
  });
  it("ignora adicionais de outro produto", () => {
    const outro: Addon = { ...ovo, id: "200.5" };
    expect(buildGroups("100", [outro])).toEqual([]);
  });
  it("hasRequired", () => {
    expect(hasRequired(groups)).toBe(true);
    expect(hasRequired([extras])).toBe(false);
  });
});

describe("selectSingle", () => {
  it("obrigatório troca a escolha e não desmarca", () => {
    let s = selectSingle([], maionese, mSim);
    s = selectSingle(s, maionese, mNao);
    expect(s.map((x) => x.addon.id)).toEqual(["100.2"]);
    s = selectSingle(s, maionese, mNao);
    expect(s.map((x) => x.addon.id)).toEqual(["100.2"]);
  });
  it("opcional desmarca no segundo toque", () => {
    const g: Group = { name: "Molho", min: 0, max: 1, options: [mSim] };
    expect(selectSingle(selectSingle([], g, mSim), g, mSim)).toEqual([]);
  });
});

describe("stepAddon", () => {
  it("respeita o máximo do grupo", () => {
    let s = stepAddon([], extras, bacon, 1);
    s = stepAddon(s, extras, ovo, 1);
    s = stepAddon(s, extras, ovo, 1);
    expect(groupCount(s, extras)).toBe(2);
    expect(qtyOf(s, ovo.id)).toBe(1);
  });
  it("chegar a zero remove", () => {
    expect(stepAddon(stepAddon([], extras, bacon, 1), extras, bacon, -1)).toEqual([]);
  });
});

describe("chooseOption", () => {
  it("max 1 seleciona único; max > 1 soma", () => {
    expect(chooseOption([], maionese, mSim).map((x) => x.addon.id)).toEqual(["100.1"]);
    expect(qtyOf(chooseOption(chooseOption([], extras, bacon), extras, bacon), bacon.id)).toBe(2);
  });
});

describe("missingGroups / addonsTotal", () => {
  it("lista obrigatórios pendentes", () => {
    expect(missingGroups(groups, []).map((g) => g.name)).toEqual(["Maionese"]);
    expect(missingGroups(groups, selectSingle([], maionese, mSim))).toEqual([]);
  });
  it("soma preço × quantidade", () => {
    const s = stepAddon(stepAddon([], extras, bacon, 1), extras, ovo, 1);
    expect(addonsTotal(s)).toBe(8);
  });
});
