const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const totalPriceEl = document.getElementById("total-price");

let cart = [];

// Add to Cart
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const id = button.dataset.id;
    const name = button.dataset.name;
    const price = parseFloat(button.dataset.price);

    const item = { id, name, price };
    cart.push(item);
    updateCart();
  });
});

// Remove from Cart (only from product card button)
document.querySelectorAll(".remove-from-cart").forEach(button => {
  button.addEventListener("click", () => {
    const id = button.dataset.id;
    // Remove first match
    const index = cart.findIndex(item => item.id === id);
    if (index !== -1) {
      cart.splice(index, 1);
      updateCart();
    }
  });
});

// Update Cart UI
function updateCart() {
  cartItems.innerHTML = "";
  let totalPrice = 0;

  cart.forEach(item => {
    totalPrice += item.price;

    const li = document.createElement("li");
    li.className = "flex justify-between bg-gray-100 p-2 rounded-md";
    li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
    cartItems.appendChild(li);
  });

  totalPriceEl.textContent = `$${totalPrice.toFixed(2)}`;
  cartCount.textContent = cart.length;
}

