// Simple Hero Banner Slideshow
const banner = document.getElementById('hero-banner');

// Array of banner images
const bannerImages = [
    'images/interface.jpg',
    'images/inside.jpg'
   
];

let currentBanner = 0;

// Change banner image every 5 seconds
function changeBanner() {
    currentBanner++;
    if (currentBanner >= bannerImages.length) currentBanner = 0;
    banner.style.backgroundImage = `url('${bannerImages[currentBanner]}')`;
}

setInterval(changeBanner, 5000);



/* ===============================
   CART LOGIC
================================ */

let cart = [];

/* ===============================
   DOM ELEMENTS
================================ */

const productListContainer = document.getElementById("product-list-container");
const cartItemsList = document.getElementById("cart-items-list");
const cartTotalSpan = document.getElementById("cart-total");
const filterButtons = document.getElementById("category-filter");
const checkoutBtn = document.querySelector(".checkout-btn");

/* ===============================
   HELPER FUNCTIONS
================================ */

function formatPrice(price) {
    return price.toFixed(2);
}

function updateTotal() {
    let total = 0;
    cart.forEach(item => total += item.price * item.quantity);
    cartTotalSpan.textContent = formatPrice(total);
    checkoutBtn.disabled = cart.length === 0;
}

/* ===============================
   CART FUNCTIONS
================================ */

function addToCart(id) {
    const card = document.querySelector(`.product-card[data-id='${id}']`);
    const name = card.querySelector("h3").textContent;
    const price = parseFloat(card.querySelector(".price").textContent.replace("$",""));
    
    const item = cart.find(i => i.id === id);
    if (item) item.quantity++;
    else cart.push({ id, name, price, quantity: 1 });

    renderCart();
}

function renderCart() {
    cartItemsList.innerHTML = "";
    if (cart.length === 0) {
        cartItemsList.innerHTML = "<p>Your cart is empty.</p>";
        updateTotal();
        return;
    }

    cart.forEach(item => {
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <span>${item.name}</span>
            <div>
                <button onclick="changeQty(${item.id}, -1)">-</button>
                ${item.quantity}
                <button onclick="changeQty(${item.id}, 1)">+</button>
            </div>
            <span>$${formatPrice(item.price * item.quantity)}</span>
        `;
        cartItemsList.appendChild(div);
    });

    updateTotal();
}

function changeQty(id, amount) {
    const item = cart.find(i => i.id === id);
    item.quantity += amount;
    if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
    renderCart();
}

/* ===============================
   FILTERING
================================ */

let currentCategory = "all";

function filterProducts(category) {
    currentCategory = category;
    document.querySelectorAll(".product-card").forEach(card => {
        if (category === "all" || card.dataset.category === category) card.style.display = "block";
        else card.style.display = "none";
    });
}

/* ===============================
   EVENTS
================================ */

document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
    btn.addEventListener("click", () => addToCart(parseInt(btn.dataset.id)));
});

filterButtons.addEventListener("click", e => {
    if (e.target.classList.contains("filter-btn")) {
        document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
        e.target.classList.add("active");
        filterProducts(e.target.dataset.category);
    }
});

checkoutBtn.addEventListener("click", () => {
    let message = "Thank you for your order ❤️\n\n";
    cart.forEach(item => message += `${item.quantity} x ${item.name} ($${formatPrice(item.price * item.quantity)})\n`);
    message += `\nTotal: $${cartTotalSpan.textContent}`;
    alert(message);
    cart = [];
    renderCart();
});

/* ===============================
   INITIALIZE
================================ */

document.addEventListener("DOMContentLoaded", () => {
    filterProducts("all");
    renderCart();
});
