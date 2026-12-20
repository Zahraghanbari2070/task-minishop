 import { loadCart } from "./cartStorage.js";

export const cart = loadCart();

export function setCart(newCart) {
  cart.splice(0, cart.length, ...newCart);
}