const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
}

const reviews = [...document.querySelectorAll(".review")];
const reviewNumber = document.querySelector(".review-number");
let reviewIndex = 0;

function showReview(index) {
  reviews.forEach((review, i) => review.classList.toggle("active", i === index));
  if (reviewNumber) reviewNumber.textContent = String(index + 1).padStart(2, "0");
}

document.querySelector(".carousel-next")?.addEventListener("click", () => {
  reviewIndex = (reviewIndex + 1) % reviews.length;
  showReview(reviewIndex);
});

document.querySelector(".carousel-prev")?.addEventListener("click", () => {
  reviewIndex = (reviewIndex - 1 + reviews.length) % reviews.length;
  showReview(reviewIndex);
});

document.querySelectorAll(".color").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".color").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

const cartCount = document.querySelector(".cart-count");
const storedProduct = localStorage.getItem("probeats-cart");
if (cartCount) cartCount.textContent = storedProduct ? "1" : "0";

document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const product = {
      name: button.dataset.name,
      price: Number(button.dataset.price),
      image: button.dataset.image
    };
    localStorage.setItem("probeats-cart", JSON.stringify(product));
    if (cartCount) cartCount.textContent = "1";
    button.textContent = "Ajouté au panier ✓";
  });
});

const checkoutProduct = document.querySelector(".summary-product");
if (checkoutProduct && storedProduct) {
  const product = JSON.parse(storedProduct);
  const price = `${product.price} €`;
  checkoutProduct.querySelector("img").src = product.image;
  checkoutProduct.querySelector("img").alt = product.name;
  checkoutProduct.querySelector("p strong").textContent = product.name;
  checkoutProduct.querySelector("p span").textContent = "Quantité 1";
  checkoutProduct.querySelector(":scope > strong").textContent = price;
  document.querySelector(".order-summary dd").textContent = price;
  document.querySelector(".order-summary .total dd").textContent = price;
  document.querySelector(".checkout-form button").textContent = `Payer ${price}`;
}

document.querySelector(".checkout-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  button.textContent = "Commande confirmée ✓";
  button.disabled = true;
});
