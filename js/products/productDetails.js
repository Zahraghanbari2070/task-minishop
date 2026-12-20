import { products } from "../data/products.js";
 export function showProductsDetails(id, cart, addtocart, updateCartQuantity, removeFromCart,
 renderCart,cartItems,myCartCount,cartCount,subtotal
 ) {
   const product = products.find((p) => p.id === id);
 
   if (!product) return;
 
   document.getElementById("homepage").style.display = "none";
   document.getElementById("cartPage").style.display = "none";
   document.getElementById("productsDetailsPage").style.display = "block";
 
   const content = document.getElementById("productsDetailsContant");
 
   content.innerHTML = `
     <div class="cart-product">
       <div class="cart-product-gallery">
         <img src="${product.image}" alt="${product.name}">
       </div>
 
       <div class="cart-product-info">
         <span class="product-category">${product.category}</span>
         <h3>${product.name}</h3>
         <div class="product-pricing">
           <strong>$${product.price}</strong>
           ${product.oldPrice ?  `
             <del>$${product.oldPrice}</del>
           ` : ""}
         </div>
         ${product.reviews ? `
           <p class="product-reviews">
             ${product.reviews} Reviews
           </p>
         ` : ""}
        
         <p class="product-shipping">
           ${product.shipping || ""}
         </p>
 
         <div class="product-features">
           ${(product.features || []).map(feature => `
             <div class="feature-item">${feature}</div>
           `).join("")}
         </div>
 
         <div class="cart-product-buttons">
           <button class="cart-add-button" onclick="addtocart(${product.id})">
             Add to Cart
           </button>
         </div>
           <!-- PRODUCT TABS -->
         <div class="product-tabs">
           <div class="product-tabs-header">
            <button class="product-tab active" data-tab="description" type="button">
              Description
             </button>
             <button class="product-tab" data-tab="specifications" type="button">
               Specifications
             </button>
             <button class="product-tab" data-tab="reviews" type="button">
              Reviews (${product.reviews || 0})
             </button>
           </div>
           <div class="product-tab-content">
             <div class="tab-panel active" data-panel="description">
               <p>${product.fullDescription || product.description || ""}</p>
             </div>
             <div class="tab-panel" data-panel="specifications">
               ${(product.specifications || []).map(spec => `
               <div class="specification-item">
                 <span>${spec.name}</span>
                 <span>${spec.value}</span>
               </div>
              `  ).join("")}
             </div>
             <div class="tab-panel" data-panel="reviews">
               <p>${product.reviews || 0} Reviews</p>
               <p>Review details are not available yet.</p>
             </div>
           </div>
         </div>
       </div>
     </div>
   `;
 
     
 
   // PRODUCT TABS FUNCTIONALITY
 
   const tabs = content.querySelectorAll(".product-tab");
   const panels = content.querySelectorAll(".tab-panel");
   function  activateTab(tabName) {
 
   tabs.forEach(tab => {
     tab.classList.toggle(
       "active",
       tab.dataset.tab === tabName
     );
   });
 
   panels.forEach(panel => {
     panel.classList.toggle(
       "active",
       panel.dataset.panel === tabName
     );
   });
 
   // UPDATE BROWSER URL
 
   const url = new URL(window.location.href);
 
   url.searchParams.set("page", "pdp");
   url.searchParams.set("id", id);
   url.searchParams.set("tab", tabName);
 
   window.history.pushState({}, "", url);
 }
 tabs.forEach(tab => {
   tab.addEventListener("click", () => {
     activateTab(tab.dataset.tab);
   });
 });
   // INITIAL URL
 
   const url = new URL(window.location.href);
 
   url.searchParams.set("page", "pdp");
   url.searchParams.set("id", id);
   url.searchParams.set("tab", "description");
 
   window.history.replaceState({}, "" , url);
 
   const addButton = content.querySelector(".cart-add-button");
   addButton.onclick = () => {
      
     addtocart(id);
     renderCart(cart, cartItems, myCartCount, cartCount, subtotal, removeFromCart);

     let quantity = cart.find(item => item.id === id)?.quantity;
     
 
     const quantityBox = document.createElement("div")
     quantityBox.className = "quantity";
     quantityBox.dataset.productId = id;
     quantityBox._addButton = addButton;
 
     quantityBox.innerHTML = `
       <button type="button" class="minus">−</button>
       <span class="qty-number">${quantity}</span>
       <button type="button" class="plus">+</button>
     `;
     addButton.replaceWith(quantityBox);
     const display = quantityBox.querySelector(".qty-number");
     quantityBox.querySelector(".plus").onclick = () => {
       quantity++;
       display.textContent = quantity;
       updateCartQuantity(id, quantity);
       renderCart(cart, cartItems, myCartCount, cartCount, subtotal, removeFromCart);
     };
     quantityBox.querySelector(".minus").onclick = () => {
       quantity--;
 
       if (quantity <= 0) {
         removeFromCart(id);
         renderCart(cart, cartItems, myCartCount, cartCount, subtotal, removeFromCart);
         quantityBox.replaceWith(addButton);
         return;
       }
       display.textContent = quantity;
       updateCartQuantity(id, quantity);
 
     };
 
 
   };
 
 
   window.scrollTo(0, 0);
}
 
 