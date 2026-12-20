 export function renderProducts(products, productsList){
 
 productsList.innerHTML = products.map(product => {
   return `
     <div class="product-card"  data-product-id="${product.id}">
       <div class="product-image">
         <img src="${product.image}" alt="${product.name}">
       </div>
 
       <div class="product-info">
         <h2>${product.name}</h2>
       </div>
 
       <div class="product-button">
         <span class="product-price">$${product.price}</span>
         <button onclick="addtocart(${product.id})">
           + Add to Cart
         </button>
       </div>
     </div>
   `;
 }).join("");
}