// Data: Product information array
const products = [
    { id: 1, name: "Classic Latte", category: "drinks", price: 4.50, popular: true, description: "Perfectly balanced classic with steamed milk." },
    { id: 2, name: "Fresh Croissant", category: "pastries", price: 3.50, popular: true, description: "Flaky, buttery, and baked fresh every morning." },
    { id: 3, name: "Vegan Sandwich", category: "sandwiches", price: 8.00, popular: false, description: "Grilled vegetables, hummus, and greens on sourdough." },
    { id: 4, name: "Americano", category: "drinks", price: 3.00, popular: false, description: "Simple, strong, and full of flavor. The purist's choice." },
    { id: 5, name: "Chocolate Muffin", category: "pastries", price: 4.00, popular: false, description: "Decadent chocolate chips in a moist, fluffy muffin." },
    { id: 6, name: "Breakfast Wrap", category: "sandwiches", price: 7.50, popular: true, description: "Eggs, cheese, spinach, and a hint of chili sauce." },
    { id: 7, name: "Espresso Doble", category: "drinks", price: 3.50, popular: false, description: "A powerful, double shot of our finest house blend." },
    { id: 8, name: "Almond Turnover", category: "pastries", price: 4.25, popular: true, description: "Flaky pastry filled with rich almond paste." },
];

let cart = []; // Array to hold items currently in the cart

// DOM Elements
const productListContainer = document.getElementById('product-list-container');
const cartItemsList = document.getElementById('cart-items-list');
const cartSubtotalSpan = document.getElementById('cart-subtotal');
const cartTaxSpan = document.getElementById('cart-tax');
const cartTotalSpan = document.getElementById('cart-total');
const filterButtons = document.getElementById('category-filter');
const sortBySelect = document.getElementById('sort-by');
const checkoutBtn = document.querySelector('.checkout-btn'); 

// --- HELPER FUNCTIONS ---

/** Converts price number to string with two decimal places */
function formatPrice(price) {
    return price.toFixed(2);
}

/** Calculates cart totals */
function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const taxRate = 0.05; // 5% tax
    const tax = subtotal * taxRate;
    const total = subtotal + tax;

    cartSubtotalSpan.textContent = formatPrice(subtotal);
    cartTaxSpan.textContent = formatPrice(tax);
    cartTotalSpan.textContent = formatPrice(total);

    // Enable/Disable checkout button
    checkoutBtn.disabled = cart.length === 0;
}

// --- RENDERING FUNCTIONS ---

/** Renders the product list based on current filters and sorting */
function renderProducts(filteredProducts = products) {
    productListContainer.innerHTML = ''; // Clear existing content

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        // --- STATIC IMAGE CODE: Image URL defined explicitly for each product ---
        let imageSrc;

        switch (product.id) {
            case 1:
                imageSrc = 'images/Classic.jpg'; // Classic Latte Image
                break;
            case 2:
                imageSrc = 'images/Fresh Croissant.jpg'; // Fresh Croissant Image
                break;
            case 3:
                imageSrc = 'images/Vegan.jpg'; // Vegan Sandwich Image
                break;
            case 4:
                imageSrc = 'images/Americano.jpg'; // Americano Image
                break;
            case 5:
                imageSrc = 'images/Chocolate.jpg'; // Chocolate Muffin Image
                break;
            case 6:
                imageSrc = 'images/Breakfast.jpg'; // Breakfast Wrap Image
                break;
            case 7:
                imageSrc = 'images/Espresso Doble.jpg'; // Espresso Doble Image
                break;
            case 8:
                imageSrc = 'images/Almond Turnover.jpg'; // Almond Turnover Image
                break;
        
        }
        // --- END OF STATIC IMAGE CODE ---

        productCard.innerHTML = `
            <img src="${imageSrc}" alt="${product.name}">
            <div class="card-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <span class="price">$${formatPrice(product.price)}</span>
                <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
        productListContainer.appendChild(productCard);
    });

    // Attach event listeners for 'Add to Cart' buttons after rendering
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            addToCart(productId);
        });
    });
}

/** Renders the shopping cart sidebar */
function renderCart() {
    cartItemsList.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p class="empty-cart-message">Your cart is empty. Start adding items!</p>';
    } else {
        cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <div class="item-details">
                    <span>${item.name}</span>
                </div>
                <div class="item-controls">
                    <button data-id="${item.id}" data-action="decrease">-</button>
                    <span class="item-quantity">${item.quantity}</span>
                    <button data-id="${item.id}" data-action="increase">+</button>
                </div>
                <span class="item-price">$${formatPrice(item.price * item.quantity)}</span>
            `;
            cartItemsList.appendChild(itemElement);
        });

        // Attach event listeners for cart control buttons
        document.querySelectorAll('.item-controls button').forEach(button => {
            button.addEventListener('click', handleCartControl);
        });
    }
    calculateTotals();
}

// --- CART LOGIC ---

/** Adds a product to the cart or increments its quantity */
function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);
    const product = products.find(p => p.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }
    renderCart();
}

/** Handles increase/decrease cart quantity */
function handleCartControl(e) {
    const productId = parseInt(e.target.dataset.id);
    const action = e.target.dataset.action;
    const itemIndex = cart.findIndex(item => item.id === productId);

    if (itemIndex > -1) {
        if (action === 'increase') {
            cart[itemIndex].quantity += 1;
        } else if (action === 'decrease') {
            cart[itemIndex].quantity -= 1;
            if (cart[itemIndex].quantity <= 0) {
                cart.splice(itemIndex, 1); // Remove if quantity hits zero
            }
        }
    }
    renderCart();
}

// --- CHECKOUT LOGIC (FIXED) ---

function handleCheckout() {
    if (cart.length > 0) {
        // Build summary message
        const total = cartTotalSpan.textContent;
        const subtotal = cartSubtotalSpan.textContent;
        const tax = cartTaxSpan.textContent;
        
        let orderSummary = "Thank you for your order!\n\n";
        orderSummary += "--- Items ---\n";
        cart.forEach(item => {
            orderSummary += `${item.quantity} x ${item.name} ($${formatPrice(item.price * item.quantity)})\n`;
        });
        orderSummary += "\n--- Summary ---\n";
        orderSummary += `Subtotal: $${subtotal}\n`;
        orderSummary += `Tax (5%): $${tax}\n`;
        orderSummary += `Total: $${total}\n\n`;
        orderSummary += "Your order is being prepared. Visca el Cafè!";

        // Display the alert message
        alert(orderSummary);

        // Optionally, clear the cart after successful (simulated) checkout
        cart = [];
        renderCart();
    }
}

// --- FILTERING AND SORTING LOGIC ---

let currentCategory = 'all';
let currentSort = 'price-asc';

/** Handles product filtering */
function filterProducts() {
    let filtered = products;

    if (currentCategory !== 'all') {
        filtered = products.filter(product => product.category === currentCategory);
    }

    return filtered;
}

/** Handles product sorting */
function sortProducts(productsToSort) {
    switch (currentSort) {
        case 'price-asc':
            productsToSort.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            productsToSort.sort((a, b) => b.price - a.price);
            break;
        case 'popular':
            // Sort popular items first
            productsToSort.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
            break;
    }
    return productsToSort;
}

/** Combines filtering and sorting and triggers rendering */
function updateMenuDisplay() {
    let displayedProducts = filterProducts();
    displayedProducts = sortProducts(displayedProducts);
    renderProducts(displayedProducts);
}


// --- INITIALIZATION AND EVENT LISTENERS ---

// Filter Button Event Listener
filterButtons.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
        // Update active class
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');

        currentCategory = e.target.dataset.category;
        updateMenuDisplay();
    }
});

// Sort Select Event Listener
sortBySelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    updateMenuDisplay();
});

// Checkout Button Listener
checkoutBtn.addEventListener('click', handleCheckout);


// Initial load
document.addEventListener('DOMContentLoaded', () => {
    updateMenuDisplay();
    renderCart();
});