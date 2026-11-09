import {
  Beef,
  Beer,
  Candy,
  Crown,
  CupSoda,
  Drumstick,
  Flame,
  IceCreamCone,
  Layers,
  Leaf,
  Milk,
  Package,
  Rocket,
  Sandwich,
  Tag,
  Users,
  Utensils,
  Zap,
  type LucideIcon,
} from "lucide-react";

/**
 * Ícone por palavra-chave do nome da categoria Saipos. A ORDEM importa:
 * regras mais específicas primeiro ("xtreme combos" é combo; "Bebidas xtreme"
 * é bebida; "Linha Saiyajin (smash)" é saiyajin, não smash).
 */
const RULES: [RegExp, LucideIcon][] = [
  [/cerveja/, Beer],
  [/shake/, Milk],
  [/combo/, Package],
  [/bebida|refri|coca|suco|água|agua/, CupSoda],
  [/sobremesa|doce/, IceCreamCone],
  [/bombo|bala|chocolate/, Candy],
  [/vegetarian|veg|salada/, Leaf],
  [/batata|frita/, Utensils],
  [/entrada|petisc|porç|porc/, Drumstick],
  [/promo/, Flame],
  [/oferta/, Tag],
  [/saiyajin/, Zap],
  [/premium/, Crown],
  [/smash/, Layers],
  [/dupl/, Users],
  [/xtreme/, Rocket],
  [/120g/, Beef],
];

export function categoryIcon(category: string): LucideIcon {
  const c = category.toLowerCase();
  return RULES.find(([re]) => re.test(c))?.[1] ?? Sandwich;
}
