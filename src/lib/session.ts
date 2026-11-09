export const CART_KEY = "totem_current_cart";
export const ORDER_KEY = "totem_current_order";
export const CUSTOMER_NAME_KEY = "totem_customer_name";
export const CUSTOMER_CPF_KEY = "totem_customer_cpf";

export function clearCustomer() {
  sessionStorage.removeItem(CUSTOMER_NAME_KEY);
  sessionStorage.removeItem(CUSTOMER_CPF_KEY);
}

export function readOrder<T>(): T | null {
  try {
    const raw = sessionStorage.getItem(ORDER_KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
