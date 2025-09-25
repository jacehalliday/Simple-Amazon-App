import header from "./header.js";
import cart from "./cart.js";

document.body.prepend(header);

const savedCartItems = localStorage.getItem("cartItems");
if (savedCartItems) {
  const items = JSON.parse(savedCartItems);
  items.forEach((item) => {
    cart.items.push(item);
  });
}

cart.render();
