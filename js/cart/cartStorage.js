 const CART_KEY = "minishop-cart";

export function loadCart() {
  try {
    const savedCart = localStorage.getItem(CART_KEY);

    if (!savedCart) return [];

    const cart = JSON.parse(savedCart);

    return Array.isArray(cart) ? cart : [];
  } catch (error) {
    console.error("Error loading cart:", error);
    return [];
  }
}
 
 export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

