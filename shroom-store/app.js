// Product Data
const products = [
    {
        id: 1,
        name: "Lion's Mane",
        emoji: "🦁",
        description: "Brain-boosting powerhouse. Improves focus, memory, and nerve regeneration.",
        price: 24.99,
        unit: "per 8oz"
    },
    {
        id: 2,
        name: "Shiitake",
        emoji: "🍄",
        description: "Classic umami bomb. Rich, earthy flavor perfect for any dish.",
        price: 18.99,
        unit: "per 8oz"
    },
    {
        id: 3,
        name: "Oyster Mushroom",
        emoji: "🦪",
        description: "Delicate and mild. Beautiful fan-shaped gems with subtle anise notes.",
        price: 16.99,
        unit: "per 8oz"
    },
    {
        id: 4,
        name: "Reishi",
        emoji: "✨",
        description: "The mushroom of immortality. Calming adaptogen for stress relief.",
        price: 34.99,
        unit: "per 4oz"
    },
    {
        id: 5,
        name: "Chaga",
        emoji: "🪨",
        description: "King of medicinal mushrooms. Antioxidant-rich immune booster.",
        price: 29.99,
        unit: "per 4oz"
    },
    {
        id: 6,
        name: "Maitake",
        emoji: "💃",
        description: "Hen of the woods. Frilly, flavorful, and fantastic for immunity.",
        price: 22.99,
        unit: "per 8oz"
    },
    {
        id: 7,
        name: "Enoki",
        emoji: "🧵",
        description: "Delicate noodle-like clusters. Crunchy texture, mild sweetness.",
        price: 12.99,
        unit: "per 4oz"
    },
    {
        id: 8,
        name: "King Trumpet",
        emoji: "👑",
        description: "Meaty and magnificent. Thick stems with scallop-like texture.",
        price: 19.99,
        unit: "per 8oz"
    },
    {
        id: 9,
        name: "Cordyceps",
        emoji: "⚡",
        description: "Natural energy booster. Athletic performance enhancer.",
        price: 39.99,
        unit: "per 2oz"
    },
    {
        id: 10,
        name: "Turkey Tail",
        emoji: "🦃",
        description: "Colorful immune champion. Gut health and cancer-fighting properties.",
        price: 27.99,
        unit: "per 4oz"
    },
    {
        id: 11,
        name: "Chanterelle",
        emoji: "🌟",
        description: "Golden beauties with fruity aroma. Chef's favorite wild mushroom.",
        price: 44.99,
        unit: "per 8oz"
    },
    {
        id: 12,
        name: "Porcini",
        emoji: "🤎",
        description: "Italian treasure. Deep, nutty flavor for risottos and pastas.",
        price: 49.99,
        unit: "per 4oz dried"
    }
];

// Cart State
let cart = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    loadCart();
});

// Render Products
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <span class="product-emoji">${product.emoji}</span>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <div class="product-price">
                    $${product.price.toFixed(2)}
                    <span class="product-unit">${product.unit}</span>
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Add +
                </button>
            </div>
        </div>
    `).join('');
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty 🍄</div>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <span class="cart-item-emoji">${item.emoji}</span>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                </div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        `).join('');
    }

    saveCart();
}

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('active');
    document.getElementById('cartOverlay').classList.toggle('active');
}

function saveCart() {
    localStorage.setItem('shroomCart', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('shroomCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCart();
    }
}

function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showToast(`Order placed! Total: $${total.toFixed(2)} 🎉`);
    cart = [];
    updateCart();
    toggleCart();
}

// Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
