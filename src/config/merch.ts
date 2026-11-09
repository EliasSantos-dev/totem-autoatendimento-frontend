/**
 * Merchandising do totem — o dono ajusta aqui sem mexer em componentes.
 * Nomes de categoria/opção = como vêm da Saipos (comparação ignora maiúsculas e
 * espaços nas pontas). Ids = codigo_saipos.
 */
export type BadgeLabel = "MAIS PEDIDO" | "NOVO" | "COMBO";

export interface MerchConfig {
  /** Ordem no rail/lista. Não listadas vão pro fim, na ordem da Saipos. */
  categoryOrder: string[];
  /** Rótulo curto no rail (a seção mostra o nome completo). */
  railLabels: Record<string, string>;
  /** Selos por produto. */
  badges: Record<string, BadgeLabel>;
  /** Nomes de opção de adicional, em prioridade, para o card "Turbine". */
  upgradePriority: string[];
  /** Produtos sugeridos (toast "Combina com" e "Que tal adicionar?"), em prioridade. */
  suggestions: string[];
}

export const merch: MerchConfig = {
  categoryOrder: [
    "Promo do dia",
    "Ofertas 90's",
    "Combos com Coca Cola (individuais)",
    "Combos para dividir <3",
    "xtreme combos",
    "Linha Saiyajin (smash)",
    "Burgers Premium",
    "Smash duplo",
    "Burgers 120g",
    "Duplinhas",
    "Xtreme",
    "Vegetariano",
    "Nossas batatas",
    "Entradas 90's",
    "Milk Shake",
    "Sobremesas",
    "Bebidas de qualidade",
    "Bebidas xtreme",
    "cerveja",
    "Bomboniere",
  ],
  railLabels: {
    "Combos com Coca Cola (individuais)": "Combos c/ Coca",
    "Combos para dividir <3": "Combos p/ dividir",
    "xtreme combos": "Combos Xtreme",
    "Linha Saiyajin (smash)": "Linha Saiyajin",
    "Bebidas de qualidade": "Bebidas",
    "Bebidas xtreme": "Bebidas Xtreme",
    cerveja: "Cerveja",
  },
  badges: {
    "27550749": "MAIS PEDIDO", // Combo Gokrusty
    "27415076": "MAIS PEDIDO", // Fase 2 O + Querido
    "27415017": "COMBO", // Dupla Saiyajin
  },
  upgradePriority: [
    "Super Sonic Mode",
    "Bacon",
    "Batata cheddar e bacon",
    "Oggy e as batatas",
    "Trocar por um milk shake",
  ],
  suggestions: [
    "27415038", // Oggy e as batatas
    "27415057", // Coca-Cola Original 1l
    "27415044", // Sonic Rings
    "27415097", // João Frango
    "27415088", // Batata
    "27415065", // Coca-Cola sem Açúcar 350ml
    "27415049", // Guaraná 1l
  ],
};
