  console.log("app.js")
  import { products } from "./data/products.js";
  import { renderProducts } from "./products/renderProducts.js";
  import { cart } from "./cart/cartState.js";
  import { addtocart as addToCartAction, removeFromCart as removeFromCartAction, updateCartQuantity as updateCartQuantityAction,clearcart as clearCartAction} from "./cart/cartActions.js";
  import { updateCart as renderCart } from "./cart/cartRender.js";
  import { scrollToCart } from "./cart/cartNavigation.js";
  import { setupProductEvents } from "./products/productEvents.js";
  import { renderCartPage } from "./cart/cartPage.js";
  import { showCartPage, showHomePage } from "./cart/pageNavigation.js";
  import { createChangePageQuantity } from "./cart/cartPageActions.js";
  import { setupCartPageEvents } from "./cart/cartPageEvents.js";
  import { showProductsDetails } from "./products/productDetails.js";


const productsList = document.querySelector(".products-list");
const searchInput = document.querySelector("#product-search");
const filterButtons = document.querySelectorAll(".filter-btn");

let selectedCategory = "All";
let searchTerm = "";

function updateProducts() {
  const filteredProducts = products.filter(product => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const searchableText =
      `${product.name} ${product.description}`.toLowerCase();

    const matchesSearch = searchableText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

renderProducts(filteredProducts, productsList);
setupProductEvents(
  filteredProducts,
  cart,
  addToCartAction,
  updateCartQuantityAction,
  removeFromCartAction,
  cartItems,
  myCartCount,
  cartCount,
  subtotal
);
}

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.trim().toLowerCase();
  updateProducts();
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;

    filterButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    updateProducts();
  });
});


const myCartCount = document.querySelector("#my-cart-count");
const cartCount = document.querySelector("#cartcount");
const cartItems = document.querySelector("#cartitems");
const subtotal = document.querySelector("#Subtotal");
const shoppingCart = document.querySelector("#shoppingcart");

window.scrollToCart = () => scrollToCart(shoppingCart);

updateProducts();

setupProductEvents(
  products,
  cart,
  addToCartAction,
  updateCartQuantityAction,
  removeFromCartAction,
  cartItems,
  myCartCount,
  cartCount,
  subtotal,
  removeFromCartAction
);

renderCart(
  cart,
  cartItems,
  myCartCount,
  cartCount,
  subtotal,
  removeFromCartAction
);

setupCartPageEvents(
  clearCartAction,
  renderCart,
  cartItems,
  myCartCount,
  cartCount,
  subtotal,
  removeFromCartAction
);
window.addtocart= addToCartAction;


window.showCartPage = showCartPage;
window.showHomePage = showHomePage;

const changePageQuantity = createChangePageQuantity(
  cart,
  removeFromCartAction,
  renderCart,
  cartItems,
  myCartCount,
  cartCount,
  subtotal,
  renderCartPage
);

renderCartPage(changePageQuantity);

const savedPage = localStorage.getItem("minishop-current-page");



const url = new URL(window.location.href);
const page = url.searchParams.get("page");
const productId = Number(url.searchParams.get("id"));

if (page === "pdp" && productId) {
  showProductsDetails(
    productId,
    cart,
    addToCartAction,
    updateCartQuantityAction,
    removeFromCartAction,
    renderCart,
    cartItems,
    myCartCount,
    cartCount,
    subtotal
  );
} else if (page === "cart"  ||  savedPage === "cart") {
  showCartPage();
} else {
   showHomePage();

}


window.addEventListener("popstate", () => {
  const url = new URL(window.location.href);
  const page = url.searchParams.get("page");
  const productId = Number(url.searchParams.get("id"));

  if (page === "pdp" && productId) {
    showProductsDetails(
      productId,
      cart,
      addToCartAction,
      updateCartQuantityAction,
      removeFromCartAction,
      renderCart,
      cartItems,
      myCartCount,
      cartCount,
      subtotal
    );
  } else if (page === "cart") {
    showCartPage(true);
  } else {
    showHomePage(true);
  }
});
