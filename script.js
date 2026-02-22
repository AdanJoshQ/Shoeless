// Product data array
const products = [
    { id: 1, name: "adidas Lifestyle Samba OG Shoes Unisex White IG1025", price: 6800 },
    { id: 2, name: "adidas Tennis & Lifestyle Grand Court", price: 4000 },
    { id: 3, name: "adidas Running Duramo 10 Shoes Women White HP2388", price: 3800 },
    { id: 4, name: "adidas Lifestyle Campus 00s Shoes Unisex Green", price: 5500 },
    { id: 5, name: "adidas Lifestyle Advantage Shoes Men White GZ5299", price: 4000 },
    { id: 6, name: "adidas Football Manchester United 24/25 Away Jersey Men Blue IU1390", price: 3800 },
    { id: 7, name: "adidas Football Team Icon 23 Jersey Men Blue HR2632", price: 1500 },
    { id: 8, name: "adidas Football Inter Miami CF Originals Short Sleeve Tee Men Pink JI6908", price: 2800 },
    { id: 9, name: "adidas Football Manchester United 24/25 Third Jersey Kids Unisex White IY7804", price: 3300 },
    { id: 10, name: "adidas Football Tiro 25 Competition Training Jersey Men Red JI6488", price: 1800 },
    { id: 11, name: "Converse Chuck 70 OX Unisex Sneakers - Black", price: 4300 },
    { id: 12, name: "Converse CHUCK 70 HI Unisex Sneakers - Black", price: 4500 },
    { id: 13, name: "Vans Sk8-Low Black/True White Suede Sneakers For Unisex", price: 4500 },
    { id: 14, name: "Vans Authentic Black Canvas Sneakers For Unisex", price: 3698 },
    { id: 15, name: "Vans Knu Skool Black/True White For Unisex", price: 5998 },
];

// Load cart and order history from local storage or initialize empty arrays
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];

// Function to save cart to local storage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Function to save order history to local storage
function saveOrderHistory() {
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));
}

// Function to show a specific page and render content
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(pageId).classList.add("active");
    
    if (pageId === "cart") renderCart();
    if (pageId === "checkout") renderCheckout();
    if (pageId === "history") renderHistory();

    updateCartCount();
}

// Function to update the cart count in the navbar
function updateCartCount() {
    document.getElementById("cart-count").textContent = cart.length;
}

// Function to add a product to the cart
function addToCart(name, price, sizeId) {
    let size = "";
    if (sizeId) {
        size = document.getElementById(sizeId).value;
        if (!size) {
            alert("Please select a size before adding to cart!");
            return;
        }
    }
    const product = { name, price, size };
    cart.push(product);
    saveCart();
    updateCartCount();
}

// Function to render the cart page
function renderCart() {
    const container = document.getElementById("cart-items");
    container.innerHTML = "";
    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
        document.getElementById("checkout-btn").style.display = "none";
        document.getElementById("cart-total").textContent = "Total: ₱0";
        return;
    }
    cart.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <span>${item.name} - ₱${item.price}</span>
            <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
        `;
        container.appendChild(div);
    });
    const total = cart.reduce((sum, i) => sum + i.price, 0);
    document.getElementById("cart-total").textContent = `Total: ₱${total}`;
    document.getElementById("checkout-btn").style.display = "block";
}

// Function to remove a product from the cart
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
    updateCartCount();
}

// Function to render the checkout page
function renderCheckout() {
    const summaryContainer = document.getElementById("checkout-summary");
    summaryContainer.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
        const div = document.createElement("div");
        div.innerHTML = `${item.name} - ₱${item.price}`;
        summaryContainer.appendChild(div);
        total += item.price;
    });
    const totalElement = document.getElementById("checkout-total");
    totalElement.textContent = `Total: ₱${total}`;
}

// NEW FUNCTION to handle the order process
function placeOrder() {
    const form = document.getElementById("checkout-form");
    const name = form.elements.name.value;
    const contact = form.elements.contact.value;
    const address = form.elements.address.value;
    const payment = form.elements.payment.value;

    if (!name || !contact || !address || !payment) {
        alert("Please fill out all fields.");
        return;
    }

    const total = cart.reduce((sum, i) => sum + i.price, 0);
    const order = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        name,
        contact,
        address,
        payment,
        items: [...cart],
        total: total,
    };
    
    orderHistory.push(order);
    saveOrderHistory();
    
    // Clear the cart
    cart = [];
    saveCart();
    
    // Update the cart count and total after clearing the cart
    updateCartCount();
    
    alert("Your order has been placed successfully!");

    // Redirect to the Orders page
    showPage("history");
}

// Function to render the order history page
function renderHistory() {
    const container = document.getElementById("order-history-list");
    container.innerHTML = "";
    if (orderHistory.length === 0) {
        container.innerHTML = "<p>No past orders yet.</p>";
        return;
    }
    // Reverse the array to show the newest orders first
    orderHistory.slice().reverse().forEach(order => {
        const div = document.createElement("div");
        div.className = "order-card";
        div.innerHTML = `
            <h3>Order on ${order.date}</h3>
            <p><strong>Customer:</strong> ${order.name}</p>
            <p><strong>Address:</strong> ${order.address}</p>
            <p><strong>Payment:</strong> ${order.payment}</p>
            <p><strong>Total:</strong> ₱${order.total}</p>
            <div>
                <h4>Items:</h4>
                ${order.items.map(i => `<p>${i.name} - ₱${i.price}</p>`).join("")}
            </div>
        `;
        container.appendChild(div);
    });
}

// Function to handle product search
function searchProducts() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const productCards = document.querySelectorAll(".product-card");

    productCards.forEach(product => {
        const name = product.querySelector("h3").innerText.toLowerCase();
        if (name.includes(input)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}

// Initial page load setup
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount(); // Update cart count on page load
    showPage("home");
});