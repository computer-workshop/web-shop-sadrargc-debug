function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
    const cart = getCart();

    let count = 0;

    for (let i = 0; i < cart.length; i++) {
        count += cart[i].qty;
    }

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.textContent = count;
    }
}

document.addEventListener("DOMContentLoaded", updateCartCount);