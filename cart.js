class Cart {
  constructor() {
    this.items = [];
  }
  get total() {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }
  addItem(product) {
    this.items.push(product);
    this.saveToStorage();
    this.render();
  }
  removeItem(product) {
    this.items = this.items.filter((item) => item !== product);
    this.saveToStorage();
    this.render();
  }
  clearCart() {
    this.items = [];
    this.saveToStorage();
    this.render();
  }
  getItems() {
    return this.items;
  }
  saveToStorage() {
    localStorage.setItem("cartItems", JSON.stringify(this.items));
  }
  render() {
    const container = document.getElementById("cart-container");
    if (!container) return;

    if (this.items.length === 0) {
      container.innerHTML = `<h2>Shopping Cart</h2><p>Your cart is empty</p>`;
      return;
    }

    const itemsHTML = this.items
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.description}" style="width: 100px; height: 100px;">
        <div>
          <h3>${item.description}</h3>
          <p>Rating: ${item.stars} stars</p>
          <p>Price: $${item.price}</p>
        </div>
      </div>
    `
      )
      .join("");

    container.innerHTML = `
      <h2 style="margin: 10px;">Shopping Cart</h2>
      ${itemsHTML}
      <div class="cart-total" style="margin: 10px;">
        <h3>Total: $${this.total.toFixed(2)}</h3>
        <button id="checkout-btn" style="background-color: #35dc43ff; color: black; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer; margin-top: 10px;">Checkout</button>
      </div>
    `;

    const checkoutButton = document.getElementById("checkout-btn");
    if (checkoutButton) {
      checkoutButton.addEventListener("click", () => {
        if (confirm("Thank you for your purchase!")) {
          this.clearCart();
        }
      });
    }
  }
}

const cart = new Cart();
export default cart;
