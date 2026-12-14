  console.log("app.js")
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 50,
    image: "images/headphone.jpg",
    category: "AUDIO",
    description: "Rich sound,all day comfort",
    label: "POPULAR",

    oldPrice: 65,
    reviews: 128,
    fullDescription: "Enjoy high-quality sound, deep bass, and all-day comfort with these wireless headphones. Perfect for music, calls, and daily use.",
    stock: "In Stock",
    shipping: "Free shipping on orders over $50",

    features: [
        "🎧 High Quality Sound",
        "🔋 Up to 40h Battery",
        "Bluetooth 5.3",
        "Lightweight Design"
    ],

    specifications: [
        { name: "Bluetooth", value: "5.3" },
        { name: "Battery Life", value: "Up to 40 Hours" },
        { name: "Connection", value: "Wireless" },
        { name: "Charging", value: "USB-C" }
    ],

    boxContents: [
        "Wireless Headphones",
        "USB-C Charging Cable",
        "User Manual"
    ]
   
  },
  {
    id: 2,
    name: "Everyday Sneakers",
    price: 80,
    image: "images/sneaker.jpg",
    category: "FOOTWEAR",
    description: "Fresh steps,effortless style",
    label: "NEW",

    fullDescription: "Step into comfort and style with these everyday sneakers. Designed for daily use, they offer a lightweight feel, durable construction, and excellent comfort for walking and casual activities.",
    stock: "In Stock" ,
    shipping: "Free shipping on orders over $50" ,
    features: [
      "👟 Comfortable Everyday Fit",
      "🪶 Lightweight Design",
      "💪 Durable Construction",
      "✨ Modern Casual Style"
    ],
    specifications: [
      { name: "Type", value: "Casual Sneakers" },
      { name: "Material", value: "Breathable Fabric" },
      { name: "Sole", value: "Rubber" },
      { name: "Usage", value: "Everyday Wear" }
    ],
    boxContents: [
       "Everyday Sneakers (1 Pair)",
       "Shoe Box"
    ],
  },
  {
    id: 3,
    name: "Classic wristwatch",
    price: 120,
    image: "images/watch_cream.png",
    category: "ACCESSORIES",
    description: "Timeless looks for every day",
    label: "" ,
    fullDescription: "Complete your look with this classic wristwatch. Featuring a timeless design, a comfortable strap, and reliable timekeeping, it's perfect for both everyday wear and special occasions.",
    stock: "In Stock",
    shipping: "Free shipping on orders over $50",
    features: [
      "⌚ Classic Elegant Design",
      "🕒 Accurate Timekeeping",
      "💎 Durable Construction",
      "✨ Perfect for Everyday Wear"
    ],
    specifications: [
      { name: "Type", value: "Analog Wristwatch" },
      { name: "Display", value: "Analog" },
      { name: "Strap", value: "Comfortable Adjustable Strap" },
      { name: "Style", value: "Classic" }
    ],
    boxContents: [
      "Classic Wristwatch",
      "Watch Box",
      "User Manual"
    ]
  },
  {
    id: 4,
    name: "Urban Backpack",
    price: 36,
    image: "images/backpack_cream.png",
    category: "LIFESTYLE",
    description: "Made for wherever you go",
    label: "" ,
    fullDescription: "Carry your essentials with ease using this stylish urban backpack. Designed for everyday use, it offers plenty of storage space, comfortable shoulder straps, and a durable construction. Perfect for school, work, and travel.",
    stock: "In Stock",
    features: [
      "🎒 Spacious Storage",
      "💻 Laptop-Friendly Compartment",
      "🪶 Lightweight Design",
      "💪 Durable Material",
    ],
    specifications: [
      { name: "Type", value: "Urban Backpack" },
      { name: "Material", value: "Polyester" },
      { name: "Compartments", value: "Multiple Pockets" },
      { name: "Usage", value: "School, Work & Travel" }
    ],
    boxContents: [
      "Urban Backpack",
      "Product Care Guide"
    ],
  }
];
let cart = JSON.parse(localStorage.getItem("minishop-cart")) || [];

const productsList = document.querySelector(".products-list");

productsList.innerHTML = products.map(product => {
  return `
    <div class="product-card">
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


const myCartCount = document.querySelector("#my-cart-count");
const cartCount = document.querySelector("#cartcount");
const cartItems = document.querySelector("#cartitems");
const subtotal = document.querySelector("#Subtotal");
const shoppingCart = document.querySelector("#shoppingcart");


function scrollToCart() {
  shoppingCart.scrollIntoView({ behavior: "smooth" });
}



const productCards = document.querySelectorAll(".product-card");

productCards.forEach((card, index) => {
  const id = index + 1;
  const productButton = card.querySelector(".product-button");
  const addButton = productButton.querySelector("button");
  card.addEventListener("click", (event) => {
    if (event.target.closest(".button")) return;
    if (event.target.closest(".product-button")) return;
    showProductsDetails(id);
  });

  addButton.onclick = (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    event.stopPropagation();
    addtocart(id);

    let quantity = cart.find(item => item.id === id)?.quantity || 1;

    const quantityBox = document.createElement("div");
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
    };

    quantityBox.querySelector(".minus").onclick = () => {
      quantity--;

      if (quantity <= 0) {
        removeFromCart(id);
        quantityBox.replaceWith(addButton);
        addButton.onclick = () => {
          quantity = 1;
          addtocart(id);
          addButton.replaceWith(quantityBox);
          display.textContent = 1;
        };
        return;
      }

      display.textContent = quantity;
      updateCartQuantity(id, quantity);
    };
  };
});

function updateCartQuantity(id, quantity) {
  const item = cart.find(item => item.id === id);

  if (item) {
    item.quantity = quantity;
    updateCart();
  }
}



function addtocart(id) {

  let found = false;

  for (let i = 0; i < cart.length; i++)  {

    if (cart[i].id === id) {
      cart[i].quantity++;
      found = true;
      break;
    }

  }

if ( found === false ) {
  const newItem = {
    id: id,
    quantity: 1
  };
  cart.push(newItem);
}
 updateCart();
}


function removeFromCart(id) {
  const newCart = [];
  for (let i = 0; i < cart.length; i++) {
        if (cart[i].id !== id) {
            newCart.push(cart[i]);
        }
    }
    cart = newCart;
    updateCart();
}


function clearcart() {
  cart = [];
  updateCart();
}


function showEmptyCart() {
  const emptyIcon = document.createElement("div");
  emptyIcon.className = "empty-cart";
  emptyIcon.textContent = "🛒";

  const emptyText = document.createElement("p");
  emptyText.textContent = "Your cart is empty. Add something you love!";

  cartItems.append(emptyIcon, emptyText);
}


function updateCart() {
  localStorage.setItem("minishop-cart", JSON.stringify(cart));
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
    });

    row.append(name, price, removeButton);
    cartItems.append(row);
  }

 
  if (cart.length === 0) {
    showEmptyCart();
  }

  document.querySelectorAll(
    "#my-cart-count, .cart-header-icon small, .my-cart-count"
   ).forEach(counter => {
    counter.textContent = cart.length;
  });


  myCartCount.textContent = cart.length;
  cartCount.textContent = totalCount;
  subtotal.textContent = `$${totalPrice}`;
  document.getElementById("cart-page-header-count").textContent = cart.length;
  syncQuantityControls();

}



function showCartPage() {
  document.getElementById("homepage").style.display = "none";
  document.getElementById("productsDetailsPage").style.display = "none";
  document.getElementById("cartPage").style.display = "block";


  window.scrollTo(0, 0);
}

function showHomePage() {
  document.getElementById("cartPage").style.display = "none";
  document.getElementById("productsDetailsPage").style.display = "none";
  document.getElementById("homepage").style.display = "block";

  window.scrollTo(0, 0);
}

function renderCartPage() {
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
      addtocart(item.id);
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

function changePageQuantity(id, amount) {
  const item = cart.find(item => item.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(id);
  } else {
    updateCart();
  }

  renderCartPage();
}

function showProductsDetails(id) {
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

    let quantity = cart.find(item => item.id === id)?.quantity || 1 ;
    addtocart(id);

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
    };
    quantityBox.querySelector(".minus").onclick = () => {
      quantity--;

      if (quantity <= 0) {
        removeFromCart(id);
        quantityBox.replaceWith(addButton);
        return;
      }
      display.textContent = quantity;
      updateCartQuantity(id, quantity);

    };


  };


  window.scrollTo(0, 0);
}

updateCart();


function syncQuantityControls() {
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


