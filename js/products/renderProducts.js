 export function renderProducts(products, productsList){

  if (products.length === 0){
    productsList.innerHTML =  `
      <div class="no-products">
        <h2>No products found!</h2>
        <p>Sorry, no products match your search.</p>
      </div>
    `;
    return;
  }
 
 productsList.innerHTML = products.map(product => {
   return `
     <div class="product-card"  data-product-id="${product.id}">
       <div class="product-image">
         <img src="${product.image}" alt="${product.name}">
       </div>
 
       <div class="product-info">
         <span class="product-category">${product.category}</span>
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