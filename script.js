import header from "./header.js";
import Product from "./product.js";
import cart from "./cart.js";

document.body.prepend(header);

const productContainer = document.getElementById("product-container");

const product1 = new Product(
  "img/socks.jpg",
  "Black and Gray Athletic Cotton Socks - 6 pairs",
  4.5,
  10.99
);
product1.render(productContainer);
const product2 = new Product(
  "img/basketball.jpg",
  "Intermediate Size Basketball",
  4.0,
  20.95
);
product2.render(productContainer);
const product3 = new Product(
  "img/shirt.jpg",
  "Adults Plain Cotton T-Shirt - 2 Pack",
  4.0,
  7.99
);
product3.render(productContainer);
const product4 = new Product(
  "img/toaster.jpg",
  "2 Slot Toaster - Black",
  4.5,
  18.99
);
product4.render(productContainer);
const product5 = new Product(
  "img/plate.jpg",
  "6 Piece White Dinner Plate",
  3.5,
  20.67
);
product5.render(productContainer);
const product6 = new Product(
  "img/bakeware.jpg",
  "6-Piece Nonstick, Carbon Steel Oven Bakeware Set",
  4.5,
  34.99
);
product6.render(productContainer);
const product7 = new Product(
  "img/sweatshirt.jpg",
  "Plain Hooded Fleece Sweatshirt",
  4.0,
  24.99
);
product7.render(productContainer);
const product8 = new Product(
  "img/towel.jpg",
  "Luxury Towel Set - Graphite Gray",
  4.5,
  35.99
);
product8.render(productContainer);
const product9 = new Product(
  "img/detergent.jpg",
  "Liquid Laundry Detergent, 110 Loads, 82.5 Fl Oz",
  4.5,
  28.99
);
product9.render(productContainer);
const product10 = new Product(
  "img/sneakers.jpg",
  "Waterproof Knit Athletic Sneakers - Gray",
  4.0,
  33.95
);
product10.render(productContainer);
const product11 = new Product(
  "img/chiffon.jpg",
  "Women's Chiffon Beachwear Cover Up",
  4.5,
  20.75
);
product11.render(productContainer);
const product12 = new Product(
  "img/sunglasses.jpg",
  "Round Sunglasses",
  4.5,
  15.65
);
product12.render(productContainer);
const product13 = new Product(
  "img/sandals.jpg",
  "Women's Two Strap Buckle Sandals - Tan",
  5.0,
  24.99
);
product13.render(productContainer);
const product14 = new Product(
  "img/curtains.jpg",
  "Blackout Curtains Set 4 - Pack - Beige",
  4.0,
  45.99
);
product14.render(productContainer);
