import { parentId } from "./derive";
import type { Addon, Group } from "./types";

export interface Selected {
  addon: Addon;
  quantity: number;
}

/** Grupos de adicionais do produto, obrigatórios primeiro (ordem estável). */
export function buildGroups(productId: string, addons: Addon[]): Group[] {
  const map = new Map<string, Group>();
  for (const a of addons) {
    if (parentId(a) !== productId) continue;
    const g = map.get(a.group) ?? { name: a.group, min: a.min, max: a.max, options: [] };
    g.options.push(a);
    map.set(a.group, g);
  }
  return [...map.values()].sort((x, y) => Number(y.min >= 1) - Number(x.min >= 1));
}

export const hasRequired = (groups: Group[]) => groups.some((g) => g.min >= 1);

export const qtyOf = (selected: Selected[], addonId: string) =>
  selected.find((s) => s.addon.id === addonId)?.quantity ?? 0;

export const groupCount = (selected: Selected[], g: Group) =>
  g.options.reduce((n, o) => n + qtyOf(selected, o.id), 0);

/** Escolha única (max = 1). Opcional desmarca; obrigatório sempre mantém uma. */
export function selectSingle(selected: Selected[], g: Group, addon: Addon): Selected[] {
  const already = selected.some((s) => s.addon.id === addon.id);
  const without = selected.filter((s) => !g.options.some((o) => o.id === s.addon.id));
  if (already && g.min === 0) return without;
  return [...without, { addon, quantity: 1 }];
}

/** Stepper (max > 1), respeitando o máximo do grupo. */
export function stepAddon(
  selected: Selected[],
  g: Group,
  addon: Addon,
  delta: number,
): Selected[] {
  const cur = qtyOf(selected, addon.id);
  if (delta > 0 && groupCount(selected, g) >= g.max) return selected;
  const next = Math.max(0, cur + delta);
  if (next === 0) return selected.filter((s) => s.addon.id !== addon.id);
  if (cur > 0) {
    return selected.map((s) => (s.addon.id === addon.id ? { ...s, quantity: next } : s));
  }
  return [...selected, { addon, quantity: next }];
}

/** Ação do botão "QUERO" do upgrade: aplica a regra do grupo da opção. */
export function chooseOption(selected: Selected[], g: Group, addon: Addon): Selected[] {
  return g.max === 1 ? selectSingle(selected, g, addon) : stepAddon(selected, g, addon, 1);
}

export const missingGroups = (groups: Group[], selected: Selected[]) =>
  groups.filter((g) => g.min >= 1 && groupCount(selected, g) < g.min);

export const addonsTotal = (selected: Selected[]) =>
  selected.reduce((t, s) => t + s.addon.price * s.quantity, 0);
