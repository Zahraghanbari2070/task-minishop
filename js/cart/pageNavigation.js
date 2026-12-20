export function showCartPage(fromHistory = false) {
  document.getElementById("homepage").style.display = "none";
  document.getElementById("productsDetailsPage").style.display = "none";
  document.getElementById("cartPage").style.display = "block";

  localStorage.setItem("minishop-current-page", "cart");
  const url = new URL(window.location.href);
  url.searchParams.set("page", "cart");
  url.searchParams.delete("id");
  url.searchParams.delete("tab");
  if (!fromHistory){
  window.history.pushState({}, "", url);
  }
  window.scrollTo(0, 0);
}

export function showHomePage(fromHistory = false ) {
  document.getElementById("cartPage").style.display = "none";
  document.getElementById("productsDetailsPage").style.display = "none";
  document.getElementById("homepage").style.display = "block";
  localStorage.setItem("minishop-current-page", "home");
  const url = new URL(window.location.href);
  url.searchParams.set("page", "home");
  url.searchParams.delete("id");
  url.searchParams.delete("tab");
  if (!fromHistory){
  window.history.pushState({}, "", url);
  }
  window.scrollTo(0, 0);
}