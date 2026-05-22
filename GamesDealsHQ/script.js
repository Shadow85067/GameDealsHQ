let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = 0;

// calculate total on load
for (let i = 0; i < cart.length; i++) {
  total += cart[i].price;
}

updateCart();

function addToCart(name, price) {
  cart.push({ name: name, price: price });
  total += price;
  localStorage.setItem("cart", JSON.stringify(cart));
  saveCart();
  updateCart();
}

function updateCart() {
  let cartList = document.getElementById("cart-items");
  let totalText = document.getElementById("total");

  if (!cartList) return; // stops errors on other pages

  cartList.innerHTML = "";

  for (let i = 0; i < cart.length; i++) {
    let item = document.createElement("li");
    item.textContent = cart[i].name + " - £" + cart[i].price;

    let removeBtn = document.createElement("button");
    removeBtn.textContent = "X";
    removeBtn.onclick = function() {
      removeFromCart(i);
    };

    item.appendChild(removeBtn);
    cartList.appendChild(item);
  }

  totalText.textContent = total;
}

function removeFromCart(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  saveCart();
  updateCart();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}
