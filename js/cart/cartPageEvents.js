 import { cart } from "./cartState.js";
 export function setupCartPageEvents(
  clearCartAction,
  renderCart,
  cartItems,
  myCartCount,
  cartCount,
  subtotal,
  removeFromCartAction
) {
  function clearcart() {
    clearCartAction();
    renderCart(
      cart,
      cartItems,
      myCartCount,
      cartCount,
      subtotal,
      removeFromCartAction
    );
  }

  window.clearcart = clearcart;
}