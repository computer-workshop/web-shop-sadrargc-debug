document.addEventListener("click", function(event) {

    if (event.target.closest(".add-to-cart")) {

        const button = event.target.closest(".add-to-cart");
        const productCard = button.closest(".product-card");

        let id, name, price, image, quantity;

        if (productCard) {

            id = productCard.dataset.id;
            name = productCard.dataset.name;
            price = Number(productCard.dataset.price);
            image = productCard.querySelector("img").getAttribute("src");

            quantity = 1;

        }
        else {

            const modal = button.closest(".product-modal");

            if (!modal) return;

            id = modal.dataset.id;
            name = modal.dataset.name;
            price = Number(modal.dataset.price);

            image = modal.querySelector(".modal-product-info img").getAttribute("src");

            const quantityInput = modal.querySelector("#quantity");

            quantity = Number(quantityInput.value);

            if (!Number.isInteger(quantity) || quantity < 1) {
                alert("Please enter a valid quantity.");
                return;
            }

        }

        let cart = getCart();

        const existingProduct = cart.find(function(item) {
            return item.id === id;
        });

        if (existingProduct) {

            existingProduct.qty += quantity;

        }
        else {

            cart.push({
                id: id,
                name: name,
                price: price,
                image: image,
                qty: quantity
            });

        }

        saveCart(cart);
        updateCartCount();

    }

});

const modal = document.querySelector(".product-modal");

const closeButton = modal.querySelector(".modal-close");

closeButton.addEventListener("click", function() {
    modal.classList.remove("active");
});

modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        modal.classList.remove("active");
    }

});


document.addEventListener("click", function(event) {

    if (event.target.closest(".view-details")) {

        const button = event.target.closest(".view-details");

        const productCard = button.closest(".product-card");

        const id = productCard.dataset.id;
        const name = productCard.dataset.name;
        const price = productCard.dataset.price;
        const description = productCard.dataset.description;

        const image = productCard.querySelector("img").getAttribute("src");

        modal.dataset.id = id;
        modal.dataset.name = name;
        modal.dataset.price = price;

        modal.querySelector(".modal-product-info img").setAttribute("src", image);

        modal.querySelector(".modal-product-description h2").textContent = name;

        modal.querySelector(".modal-product-description p").textContent = description;

        modal.querySelector(".modal-purchase-info h3").textContent = "$" + Number(price).toFixed(2);

        modal.classList.add("active");

    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        const modal = document.querySelector(".product-modal");

        modal.classList.remove("active");

    }

});

const searchInput = document.getElementById("product-search");

const productCards = document.querySelectorAll(".product-card");

let selectedCategory = "all";

function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();

    for (let i = 0; i < productCards.length; i++) {

        const productName = productCards[i].dataset.name.toLowerCase();

        const productCategory = productCards[i].dataset.category;

        const matchesSearch = productName.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            productCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            productCards[i].style.display = "";
        }
        else {
            productCards[i].style.display = "none";
        }
    }
}

searchInput.addEventListener("input", function() {
    filterProducts();
});

const categoryButtons = document.querySelectorAll(".category-filters button");

for (let i = 0; i < categoryButtons.length; i++) {

    categoryButtons[i].addEventListener("click", function() {

        selectedCategory = this.dataset.category;

        filterProducts();

    });
}
