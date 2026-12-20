 import { updateCartQuantity } from "./cartActions.js";
 export function createChangePageQuantity(
  cart,
  removeFromCartAction,
  renderCart,
  cartItems,
  myCartCount,
  cartCount,
  subtotal,
  renderCartPage
) {
 function changePageQuantity(id, amount) {
   const item = cart.find(item => item.id === id);
   if (!item) return;

   const newQuantity = item.quantity + amount;
 
  
 
   if (newQuantity <= 0) {
     removeFromCartAction(id);
   } else {
     updateCartQuantity(id, newQuantity);
   }

   renderCart(cart, cartItems, myCartCount, cartCount, subtotal, removeFromCartAction);
 
   renderCartPage(changePageQuantity);
 }
 return changePageQuantity;
}