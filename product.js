import cart from "./cart.js";

class Product {
  constructor(image, description, stars, price) {
    this.image = image;
    this.description = description;
    this.stars = stars;
    this.price = price;
  }
  render(parent) {
    const product = document.createElement("div");
    product.className = "item-container";
    product.innerHTML = `
          <div class="image-container">
            <img src="${this.image}" alt="${this.description}" />
          </div>
            <div>${this.description}</div>
            <div>${this.stars}</div>
            <div>$${this.price}</div>
            <div>
            <button>Add to Cart</button>
            </div>`;
    parent.appendChild(product);
    const button = product.querySelector("button");
    button.addEventListener("click", () => {
      console.log(this);
      cart.addItem(this);
    });
  }
}

export default Product;
