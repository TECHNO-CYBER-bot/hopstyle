let cart = [];

function addToCart(button) {
  const card = button.closest(".product-card");
  const title = card.querySelector(".title").textContent;
  const img = card.querySelector("img").getAttribute("src");
  const priceText = card.querySelector(".sale").textContent;
  const price = parseFloat(priceText.replace(/[^0-9.]/g, ""));

  const existing = cart.find(item => item.title === title);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ title, img, price, qty: 1 });
  }

  updateCartDisplay();
}

function toggleCart() {
  const cartPanel = document.getElementById("cart-panel");
  cartPanel.classList.toggle("open");
  updateCartDisplay();
}

function updateCartDisplay() {
  const cartItemsDiv = document.getElementById("cart-items");
  const cartTotalDiv = document.getElementById("cart-total");

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>No orders</p>";
    cartTotalDiv.innerHTML = "";
    return;
  }

  cartItemsDiv.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;

    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";
    itemDiv.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <div class="cart-details">
        <p>${item.title}</p>
        <small>Qty: ${item.qty}</small><br>
        <small>Rs.${(item.price * item.qty).toLocaleString()} PKR</small>
      </div>
    `;

    cartItemsDiv.appendChild(itemDiv);
  });

  cartTotalDiv.innerHTML = `<hr><strong>Total: Rs.${total.toLocaleString()} PKR</strong>`;
}
