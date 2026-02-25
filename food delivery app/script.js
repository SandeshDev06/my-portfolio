function changeQty(btn, value) {
  const qtyEl = btn.parentElement.querySelector(".qty");
  let qty = parseInt(qtyEl.textContent);
  qty = Math.max(1, qty + value);
  qtyEl.textContent = qty;
}

function addItem(btn, name, price) {
  const qty = parseInt(btn.parentElement.querySelector(".qty").textContent);
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  for (let i = 0; i < qty; i++) {
    cart.push({ item: name, price });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  btn.textContent = "Added ✓";
  btn.style.background = "green";
  setTimeout(() => {
    btn.textContent = "Add";
    btn.style.background = "#ff4d4d";
  }, 1000);
}

function filterMenu(type) {
  document.querySelectorAll(".categories button")
    .forEach(btn => btn.classList.remove("active"));

  event.target.classList.add("active");

  document.querySelectorAll(".menu-item").forEach(item => {
    if (type === "all" || item.classList.contains(type)) {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
}