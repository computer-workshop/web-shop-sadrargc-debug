const paymentForm = document.querySelector(".payment-form");

paymentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const fullName = document.getElementById("full-name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    const address = document.getElementById("address").value;
    const city = document.getElementById("city").value;
    const postalCode = document.getElementById("postal-code").value;
    const country = document.getElementById("country").value;

    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;

    const cart = getCart();

    if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
    }

    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {

        subtotal += cart[i].price * cart[i].qty;

    }

    let shipping = 0;

    if (cart.length > 0 && subtotal < 50) {
        shipping = 5;
    }

    const total = subtotal + shipping;

    const order = {
        id: Date.now(),

        customer: {
            fullName: fullName,
            email: email,
            phone: phone
        },

        shippingAddress: {
            address: address,
            city: city,
            postalCode: postalCode,
            country: country
        },

        paymentMethod: paymentMethod,

        products: cart,

        subtotal: subtotal,
        shipping: shipping,
        total: total,

        date: new Date().toLocaleString()
    };

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    saveCart([]);

    updateCartCount();

    window.location.href = "success.html";

});