import { products } from "../data/products.js";
import { cart } from "./cartState.js";
import { addtocart as addToCartAction } from "./cartActions.js";
 
 
 export function renderCartPage(changePageQuantity) {
   const container = document.getElementById("cartPageItems");
 
   container.innerHTML = "";
 
   let total = 0;
   let count = 0;
 
   if (cart.length === 0) {
     container.innerHTML = `
       <div class="cart-empty">
         <div>🛒</div>
         <h3>Your cart is empty!</h3>
         <p>Add some products to your shopping cart.</p>
       </div>
     `;
   }
 
   cart.forEach(item => {
     const product = products.find(p => p.id === item.id);
     if (!product) return;
 
     const lineTotal = product.price * item.quantity;
 
     total += lineTotal;
     count += item.quantity;
 
     const row = document.createElement("div");
     row.className = "cart-product";
 
     row.innerHTML = `
         <!-- تصویر محصول -->
     <div class="cart-product-gallery">
         <img src="${product.image}" alt="${product.name}">
     </div>
 
     <!-- اطلاعات اصلی محصول -->
     <div class="cart-product-info">
 
         <!-- دسته بند-->
         <span class="product-category">
             ${product.category || ""}
         </span>
 
         <!-- product name -->
         <h2>${product.name}</h2>
 
         <!--ratings and reviews -->
         <div class="product-rating">
             <span>★★★★☆</span>
             <span>(${product.reviews || 0} reviews)</span>
         </div>
 
         <!-- price -->
         <div class="product-pricing">
             <strong>$${product.price.toFixed(2)}</strong>
 
             ${
                 product.oldPrice > product.price
                 ? `
                     <del>$${product.oldPrice.toFixed(2)}</del>
                     <span class="discount">
                         -${Math.round((1 - product.price / product.oldPrice) * 100)}%
                     </span>
                 `
                 : ""
             }
         </div>
 
         <!-- product description -->
         <p class="product-description">
             ${product.fullDescription || product.description || ""}
         </p>
 
         <!-- availability -->
         <div class="product-status">
             <span>✓ ${product.stock || "In Stock"}</span>
             <span>🚚 ${product.shipping || "Shipping information unavailable"}</span>
         </div>
 
         <!-- products features -->
         <div class="product-features">
             ${(product.features || []).map(feature => `
                 <div class="feature-item">${feature}</div>
             `).join("")}
         </div>
 
         <!-- number and delete products -->
         <div class="cart-product-actions">
 
             <div class="cart-product-quantity">
                 <button class="minus">−</button>
                 <span>${item.quantity}</span>
                 <button class="plus">+</button>
             </div>
             <!-- products button -->
             <div class="cart-product-buttons">
 
               <button type="button" class="cart-add-button">
                 🛒 Add to Cart
               </button>
 
               <button type="button" class="cart-favorite-button">
                  ♡
               </button>
 
             </div>
 
         </div>
 
     </div>
 
     <!-- مشخصات تکمیلی -->
     <div class="product-extra">
 
         <div class="products-tabs">
            <button class="product-tab active" data-tab="description">
              Description
             </button>
             <button class="product-tab" data-tab="specifications">
               Specifications
             </button>
             <button class="product-tab" data-tab="reviews">
                Reviews (${product.reviews || 0})
             </button>
         </div>
         <div class="product-tab-layout">
             <div class="tab-panel active" data-panel="description">
               <p> ${product.fullDescription || product.description || ""}</p>
             </div>
             <div class="tab-panel" data-panel="specifications">
               <ul class="specifications-list">
                     ${(product.specifications || []).map(spec => `
                         <li>
                             <strong>${spec.name}:</strong>
                             <span>${spec.value}</span>
                         </li>
                     `).join("")}
               </ul>
             </div>
           </div>
 
         <div class="extra-box">
             <h3>📦 What's in the Box?</h3>
             <ul>
                 ${(product.boxContents || []).map(content => `
                     <li>${content}</li>
                 `).join("")}
             </ul>
         </div>
 
     </div>
     `;
 
     // Product tabs functionality
     const tabs = row.querySelectorAll(".product-tab");
 
     const panels = row.querySelectorAll(".tab-panel");
 
     tabs.forEach(tab => {
 
         tab.addEventListener("click", () => {
 
             // Remove active class from all tabs
             tabs.forEach(item => {
                 item.classList.remove("active");
             });
 
             // Hide all tab panels
             panels.forEach(panel => {
                 panel.classList.remove("active");
             });
 
             // Activate selected tab
             tab.classList.add("active");
 
             // Show selected content
             const selectedPanel = row.querySelector(
                 `[data-panel="${tab.dataset.tab}"]`
             );
 
             if (selectedPanel) {
                 selectedPanel.classList.add("active");
             }
 
         });
 
     });
 
      // عملکرد دکمه Add to Cart
     row.querySelector(".cart-add-button").onclick = () => {
       addToCartAction(item.id);
     };
 
     row.querySelector(".minus").onclick = () => {
       changePageQuantity(item.id, -1);
     };
 
     row.querySelector(".plus").onclick = () => {
       changePageQuantity(item.id, 1);
     };
 
     container.appendChild(row);
   });
 
 }