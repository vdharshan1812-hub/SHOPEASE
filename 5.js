// Product data stored in JavaScript objects

const products = [

    {
        id: 1,
        name: "Wireless Headphones",
        description: "High quality sound",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },

    {
        id: 2,
        name: "Smart Watch",
        description: "Track your daily activities",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },

    {
        id: 3,
        name: "Laptop",
        description: "Powerful performance",
        price: 45999,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
    },

    {
        id: 4,
        name: "Mobile Phone",
        description: "Modern smartphone",
        price: 15999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
    }

];

// Cart state

let cart = [];

// Get HTML elements

const productList = document.getElementById("productList");

const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");

const totalPrice = document.getElementById("totalPrice");

const checkoutBtn = document.getElementById("checkoutBtn");

const modal = document.getElementById("checkoutModal");

const orderSummary = document.getElementById("orderSummary");

// Format price

function formatPrice(price) {

    return "₹" + price.toLocaleString("en-IN");

}

// Display products dynamically

function displayProducts() {

    productList.replaceChildren();

    products.forEach(function(product) {

        const card = document.createElement("article");

        card.className = "product-card";

        const image = document.createElement("img");

        image.src = product.image;
        image.alt = product.name;
        image.className = "product-image";

        const name = document.createElement("h3");

        name.textContent = product.name;

        const description = document.createElement("p");

        description.textContent = product.description;

        const price = document.createElement("p");

        price.className = "price";

        price.textContent = formatPrice(product.price);

        const button = document.createElement("button");

        button.className = "add-btn";

        button.textContent = "Add to Cart";

        button.addEventListener("click", function() {

            addToCart(product.id);

        });

        card.append(
            image,
            name,
            description,
            price,
            button
        );

        productList.appendChild(card);

    });

}

// Add product to cart

function addToCart(id) {

    const product = products.find(function(item) {

        return item.id === id;

    });

    if (!product) return;

    const existingItem = cart.find(function(item) {

        return item.id === id;

    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            id: product.id,
            quantity: 1

        });

    }

    updateCart();

}

// Calculate total quantity

function calculateCount() {

    return cart.reduce(function(total, item) {

        return total + item.quantity;

    }, 0);

}

// Calculate total price

function calculateTotal() {

    return cart.reduce(function(total, item) {

        const product = products.find(function(product) {

            return product.id === item.id;

        });

        return total + product.price * item.quantity;

    }, 0);

}

// Display cart

function updateCart() {

    cartItems.replaceChildren();

    if (cart.length === 0) {

        const empty = document.createElement("p");

        empty.className = "empty";

        empty.textContent = "Your cart is empty.";

        cartItems.appendChild(empty);

    }

    cart.forEach(function(item) {

        const product = products.find(function(product) {

            return product.id === item.id;

        });

        if (!product) return;

        const row = document.createElement("div");

        row.className = "cart-item";

        const name = document.createElement("span");

        name.textContent = product.name;

        const quantity = document.createElement("div");

        quantity.className = "quantity-controls";

        const minus = document.createElement("button");

        minus.textContent = "−";

        minus.setAttribute("aria-label", "Decrease quantity");

        minus.addEventListener("click", function() {

            changeQuantity(item.id, -1);

        });

        const count = document.createElement("span");

        count.textContent = item.quantity;

        const plus = document.createElement("button");

        plus.textContent = "+";

        plus.setAttribute("aria-label", "Increase quantity");

        plus.addEventListener("click", function() {

            changeQuantity(item.id, 1);

        });

        quantity.append(minus, count, plus);

        const price = document.createElement("span");

        price.textContent = formatPrice(
            product.price * item.quantity
        );

        const remove = document.createElement("button");

        remove.textContent = "Remove";

        remove.className = "remove-btn";

        remove.addEventListener("click", function() {

            removeItem(item.id);

        });

        row.append(
            name,
            quantity,
            price,
            remove
        );

        cartItems.appendChild(row);

    });

    // Update cart count and total

    cartCount.textContent = calculateCount();

    totalPrice.textContent = formatPrice(calculateTotal());

    checkoutBtn.disabled = cart.length === 0;

}

// Change quantity

function changeQuantity(id, amount) {

    const item = cart.find(function(item) {

        return item.id === id;

    });

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(function(item) {

            return item.id !== id;

        });

    }

    updateCart();

}

// Remove item

function removeItem(id) {

    cart = cart.filter(function(item) {

        return item.id !== id;

    });

    updateCart();

}

// Checkout preview

checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) return;

    orderSummary.replaceChildren();

    cart.forEach(function(item) {

        const product = products.find(function(product) {

            return product.id === item.id;

        });

        if (!product) return;

        const row = document.createElement("div");

        row.className = "order-item";

        const name = document.createElement("span");

        name.textContent =
            product.name + " × " + item.quantity;

        const price = document.createElement("span");

        price.textContent = formatPrice(
            product.price * item.quantity
        );

        row.append(name, price);

        orderSummary.appendChild(row);

    });

    document.getElementById("modalTotal").textContent =
        formatPrice(calculateTotal());

    modal.hidden = false;

});

// Close modal

document.getElementById("closeModal")
    .addEventListener("click", function() {

        modal.hidden = true;

    });

// Close modal by clicking outside

modal.addEventListener("click", function(event) {

    if (event.target === modal) {

        modal.hidden = true;

    }

});

// Confirm demo order

document.getElementById("confirmBtn")
    .addEventListener("click", function() {

        alert("Demo order confirmed successfully!");

        cart = [];

        updateCart();

        modal.hidden = true;

    });

// Initial display

displayProducts();

updateCart();