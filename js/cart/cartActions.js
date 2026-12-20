 import { cart } from "./cartState.js";
import { saveCart } from "./cartStorage.js";

export function addtocart(id) {
  const foundItem = cart.find(item => item.id === id);

  if (foundItem) {
    foundItem.quantity++;
  } else {
    cart.push({
      id: id,
      quantity: 1
    });
  }

  saveCart(cart);
}

export function removeFromCart(id) {
  const index = cart.findIndex(item => item.id === id);

  if (index !== -1) {
    cart.splice(index, 1);
  }

  saveCart(cart);
}

export function updateCartQuantity(id, quantity) {
  const item = cart.find(item => item.id === id);

  if (!item) return;

  if (quantity <= 0) {
    removeFromCart(id);
    return;
  }

  item.quantity = quantity;
  saveCart(cart);
}

export function clearcart() {
  cart.splice(0, cart.length);
  saveCart(cart);
}