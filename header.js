const header = document.createElement("div");
header.innerHTML = `<header class="header">
      <div class="grow1 white">
        <img src="img/Amazon_logo.png" alt="Amazon Logo" class="home-page" style="cursor: pointer;"/>
      </div>
      <div class="grow2">
        <div class="search-container">Search</div>
      </div>
      <div class="white">Returns<br /><strong>& Orders</strong></div>
      <div class="white cart-button" style="cursor: pointer;"><strong>Cart</strong></div>
    </header>`;

header.addEventListener("click", function (event) {
  if (event.target.closest(".cart-button")) {
    window.location.href = "cart.html";
  }
});
header.addEventListener("click", function (event) {
  if (event.target.closest(".home-page")) {
    window.location.href = ".";
  }
});

export default header;
