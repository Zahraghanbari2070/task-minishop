 import { showProductsDetails } from "./productDetails.js";
 import { updateCart as renderCart } from "../cart/cartRender.js";
 export function setupProductEvents(
  products,
  cart,
  addToCartAction,
  updateCartQuantityAction,
  removeFromCartAction,
  cartItems,
  myCartCount,
  cartCount,
  subtotal
  ){
 const productCards = document.querySelectorAll(".product-card");

 
productCards.forEach((card, index) => {
   const id = Number(card.dataset.productId);
   const productButton = card.querySelector(".product-button");
   const addButton = productButton.querySelector("button");
   card.addEventListener("click", (event) => {
     if (event.target.closest(".button")) return;
     if (event.target.closest(".product-button")) return;
     showProductsDetails(id, cart, addToCartAction,updateCartQuantityAction, removeFromCartAction,
      renderCart,cartItems,myCartCount,cartCount,subtotal
     );
   });
 
   addButton.onclick = (event) => {
     event.preventDefault();
     event.stopImmediatePropagation();
     event.stopPropagation();
     addToCartAction(id);
     renderCart(cart, cartItems, myCartCount, cartCount, subtotal, removeFromCartAction);
    
     const item = cart.find(item => item.id === id);
     let displayQuantity = item ? item.quantity : 1;
 
     const quantityBox = document.createElement("div");
     quantityBox.className = "quantity";
     quantityBox.dataset.productId = id;
     quantityBox._addButton = addButton;
 
     quantityBox.innerHTML = `
       <button type="button" class="minus">−</button>
       <span class="qty-number">${displayQuantity}</span>
       <button type="button" class="plus">+</button>
     `;
 
     addButton.replaceWith(quantityBox);
 
     const display = quantityBox.querySelector(".qty-number");
 
     quantityBox.querySelector(".plus").onclick = () => {
       addToCartAction(id);
       const updatedItem = cart.find(item => item.id === id);
       displayQuantity = updatedItem.quantity;
       display.textContent = displayQuantity;
       renderCart(cart, cartItems, myCartCount, cartCount, subtotal, removeFromCartAction);
     };
 
     quantityBox.querySelector(".minus").onclick = () => {
      const item = cart.find(item => item.id === id);

      if (!item){
        quantityBox.replaceWith(addButton);
        return;
      }
      if (item.quantity <= 1) {
        removeFromCartAction(id);
        quantityBox.replaceWith(addButton);
      } else {
        updateCartQuantityAction(id, item.quantity - 1);
        const updatedItem = cart.find(item => item.id === id);
        displayQuantity = updatedItem.quantity;
        display.textContent = displayQuantity;
      }
      renderCart(cart,cartItems,myCartCount,cartCount,subtotal,removeFromCartAction);
    }
   };
  });
}
 