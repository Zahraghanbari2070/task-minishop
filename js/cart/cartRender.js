import { products } from "../data/products.js";
import { cart } from "./cartState.js";


export function showEmptyCart(cartItems) {
  const emptyIcon = document.createElement("div");
  emptyIcon.className = "empty-cart";
  emptyIcon.textContent = "🛒";

  const emptyText = document.createElement("p");
  emptyText.textContent = "Your cart is empty. Add something you love!";

  cartItems.append(emptyIcon, emptyText);
}

export function syncQuantityControls() {
  document.querySelectorAll(".quantity[data-product-id]").forEach(box => {

    const id = Number(box.dataset.productId);
    const item = cart.find(item => item.id === id);

    if (item) {
      box.querySelector(".qty-number").textContent = item.quantity;
    } else {
      if (box._addButton) {
        box.replaceWith(box._addButton);
      }
    }

  });
}

export function updateCart(cart, cartItems, myCartCount,cartCount,subtotal,removeFromCart) {
  cartItems.textContent = ""; 

  let totalCount = 0;
  let totalPrice = 0;

  for (const item of cart) {
 
    const product = products.find((p) => p.id === item.id);
    const linePrice = product.price * item.quantity;

    totalCount += item.quantity;
    totalPrice += linePrice;

  
    const row = document.createElement("div");
    row.className = "cart-item";

    const name = document.createElement("span");
    name.textContent = `${product.name} × ${item.quantity}`;

    const price = document.createElement("span");
    price.textContent = `$${linePrice}`;

    const removeButton = document.createElement("button");
    removeButton.textContent = "✕";
    removeButton.addEventListener("click", () => {
      removeFromCart(item.id);
      updateCart(cart,cartItems,myCartCount,cartCount,subtotal,removeFromCart);
    });

    row.append(name, price, removeButton);
    cartItems.append(row);
  }

 
  if (cart.length === 0) {
    showEmptyCart(cartItems);
  }

  document.querySelectorAll(
    "#my-cart-count, .cart-header-icon small, .my-cart-count"
   ).forEach(counter => {
    counter.textContent = cart.length;
  });


  myCartCount.textContent = cart.length;
  cartCount.textContent = totalCount;
  subtotal.textContent = `$${totalPrice}`;
   const cartPageHeaderCount = document.getElementById("cart-page-header-count");

   if (cartPageHeaderCount){
    cartPageHeaderCount.textContent = cart.length;
   }
  syncQuantityControls();

}
