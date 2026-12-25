const ordersContainer = document.getElementById("orders-container");

const orders = JSON.parse(localStorage.getItem("orders")) || [];

function displayOrders() {

        if (orders.length === 0) {

        ordersContainer.innerHTML = "<p class='empty-orders'>You haven't placed any orders yet.</p>";

        return

        }

        for (let i = 0; i < orders.length; i++) {

        const order = orders[i];

        const orderElement = document.createElement("article");

        orderElement.classList.add("order-card"); 
        
        orderElement.innerHTML = `
            <h2>Order #${order.id}</h2>

            <p>Date: ${order.date}</p>

            <p>Payment Method: ${order.paymentMethod}</p>

            <h3>Order Summary</h3>

            <p>Subtotal: $${order.subtotal.toFixed(2)}</p>

            <p>Shipping: $${order.shipping.toFixed(2)}</p>

            <h3>Total: $${order.total.toFixed(2)}</h3>
        `;

        for (let j = 0; j < order.products.length; j++) {

        const product = order.products[j];

        orderElement.innerHTML += `
            <div class="order-product">

                <img src="${product.image}" alt="${product.name}">

                <div class="order-product-info">
                    <h4>${product.name}</h4>

                    <p>Price: $${product.price.toFixed(2)}</p>

                    <p>Quantity: ${product.qty}</p>

                    <p>Subtotal: $${(product.price * product.qty).toFixed(2)}</p>
                </div>

            </div>
        `;

        }

        ordersContainer.appendChild(orderElement);

        }
    

}

displayOrders();

