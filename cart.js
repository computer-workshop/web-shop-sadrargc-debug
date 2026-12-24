const cartItems = document.getElementById("cart-items");

const cartSubtotal = document.getElementById("cart-subtotal");
const cartShipping = document.getElementById("cart-shipping");
const cartTotal = document.getElementById("cart-total");

const cart = getCart();

function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p class='empty-cart'>Your cart is empty. Start exploring our coffee collection!</p>";

        return;

        }

    for (let i = 0; i < cart.length; i++) {

        const product = cart[i];

        const cartItem = document.createElement("article");

        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `

        <img src="${product.image}" alt="${product.name}">

        <div class="cart-item-info">

            <h2>${product.name}</h2>

            <p>Price: $${product.price.toFixed(2)}</p>

            <div class="quantity-controls">

            <button class="decrease-quantity">−</button>

            <span>${product.qty}</span>

            <button class="increase-quantity">+</button>

        </div>

        <p class="cart-item-total">
            $${(product.price * product.qty).toFixed(2)}
        </p>

        <button class="remove-from-cart">Remove</button>
    `;

    cartItems.appendChild(cartItem);

    }

}

cartItems.addEventListener("click", function(event) {

    if (event.target.classList.contains("increase-quantity")) {

        const cartItem = event.target.closest(".cart-item");

        const productName = cartItem.querySelector("h2").textContent;

        const product = cart.find(function(item) {
            return item.name === productName;
        });

        product.qty++;

        saveCart(cart);

        location.reload();

    }

    if (event.target.classList.contains("decrease-quantity")) {

        const cartItem = event.target.closest(".cart-item");

        const productName = cartItem.querySelector("h2").textContent;

        const product = cart.find(function(item) {
            return item.name === productName;
        });

        if (product.qty > 1) {
            product.qty--;
        }

        saveCart(cart);

        location.reload();

    }

});

cartItems.addEventListener("click", function(event) {

    if (event.target.classList.contains("remove-from-cart")) {

        const cartItem = event.target.closest(".cart-item");

        const productName = cartItem.querySelector("h2").textContent;

        const updatedCart = cart.filter(function(product) {
            return product.name !== productName;
        });

        saveCart(updatedCart);

        location.reload();

    }

});

let subtotal = 0;

let shipping = 0;

function calculateSubtotal() {

    for (let i = 0; i < cart.length; i++) {

        subtotal += cart[i].price * cart[i].qty;

    }

    cartSubtotal.textContent = "$" + subtotal.toFixed(2);

}

function calculateShipping() {

    if (cart.length > 0 && subtotal < 50) {
        shipping = 5;
    }

    cartShipping.textContent = "$" + shipping.toFixed(2);

}

function calculateTotal() {

    let total = subtotal + shipping;

    cartTotal.textContent = "$" + total.toFixed(2);

}

displayCart();

calculateSubtotal();

calculateShipping();

calculateTotal();