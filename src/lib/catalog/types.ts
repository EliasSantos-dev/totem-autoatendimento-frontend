export interface Product {
  /** codigo_saipos */
  id: string;
  name: string;
  price: number;
  /** tamanho (quando não é "Único") ou a categoria */
  desc: string;
  category: string;
  image_url?: string;
}

export interface Addon {
  /** codigo_saipos do complemento: "<idDoProduto>.<idDaOpcao>" */
  id: string;
  /** complemento_item (a opção) */
  name: string;
  price: number;
  /** complemento (o grupo de escolha) */
  group: string;
  /** min_choices / max_choices do grupo */
  min: number;
  max: number;
}

export interface Group {
  name: string;
  min: number;
  max: number;
  options: Addon[];
}

export interface Category {
  /** nome completo (título da seção) */
  name: string;
  /** rótulo do rail */
  label: string;
  products: Product[];
}

export interface Catalog {
  products: Product[];
  addons: Addon[];
  categories: Category[];
}
