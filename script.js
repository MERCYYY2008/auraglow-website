// DOM Elements
const header = document.querySelector("header");
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");
const cartCountElement = document.querySelector('.cart-count');

// Scroll Effect
window.addEventListener("scroll", () => {
    if (header) {
        header.classList.toggle("shadow", window.scrollY > 0);
    }
});

// Mobile Menu Toggle
if (menuIcon && navbar) {
    menuIcon.onclick = () => {
        navbar.classList.toggle("active");
        menuIcon.classList.toggle('bx-x'); 
    };
}

// Close menu on scroll or link click
window.addEventListener("scroll", () => {
    if (navbar && navbar.classList.contains("active")) {
        navbar.classList.remove("active");
        if (menuIcon) menuIcon.classList.remove('bx-x');
    }
});

document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        if (navbar && navbar.classList.contains("active")) {
            navbar.classList.remove("active");
            if (menuIcon) menuIcon.classList.remove('bx-x');
        }
    });
});

// CART MANAGEMENT
function openCart() {
    const modal = document.getElementById('cartModal');
    if (modal) {
        modal.style.display = 'flex';
        cart.renderCart();
    }
}

function closeCart() {
    const modal = document.getElementById('cartModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('auraGlowCart')) || [];
        this.updateCartCount();
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({ ...product, quantity: 1 });
        }
        this.saveCart();
        this.updateCartCount();
        this.showNotification(`"${product.name}" added to cart!`);
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
        this.renderCart();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, parseInt(quantity) || 1);
            this.saveCart();
            this.updateCartCount();
            this.renderCart();
        }
    }

    saveCart() {
        localStorage.setItem('auraGlowCart', JSON.stringify(this.items));
    }

    updateCartCount() {
        const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
        const cartCounts = document.querySelectorAll('.cart-count');
        cartCounts.forEach(el => {
            el.textContent = totalItems;
            el.style.opacity = totalItems > 0 ? '1' : '0.5';
        });
    }

    getTotalPrice() {
        return this.items.reduce((total, item) => {
            const price = parseFloat(item.price.toString().replace(/[^\d]/g, ''));
            return total + (price * item.quantity);
        }, 0);
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'cart-notification show';
        notification.innerHTML = `<i class='bx bx-check-circle'></i> ${message}`;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.right = '20px';
        }, 10);

        setTimeout(() => {
            notification.style.right = '-300px';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    renderCart() {
        const cartContent = document.querySelector('.cart-content');
        if (!cartContent) return;

        if (this.items.length === 0) {
            cartContent.innerHTML = `
                <div class="empty-cart">
                    <i class='bx bx-shopping-bag' style='font-size: 3rem; color: var(--accent-light);'></i>
                    <p>Your cart is empty</p>
                    <a href="products.html" class="hero-btn" onclick="closeCart()">Shop Now</a>
                </div>`;
            return;
        }

        let cartHTML = '<div class="cart-items">';
        this.items.forEach(item => {
            const price = parseFloat(item.price.toString().replace(/[^\d]/g, ''));
            cartHTML += `
                <div class="cart-item">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p class="cart-item-price">₦${price.toLocaleString()}</p>
                    </div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="cart.updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="cart.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-btn" onclick="cart.removeItem('${item.id}')"><i class='bx bx-trash'></i></button>
                </div>
            `;
        });

        cartHTML += `
            </div>
            <div class="cart-footer">
                <div class="cart-total">
                    <strong>Total: ₦${this.getTotalPrice().toLocaleString()}</strong>
                </div>
                <button class="checkout-btn" onclick="openCheckout()">Proceed to Checkout</button>
            </div>
        `;
        cartContent.innerHTML = cartHTML;
    }
}

const cart = new ShoppingCart();

// Products Data
const productsData = [
    {
        id: 'product-1',
        name: 'Gentle Foam Cleanser',
        price: '25000',
        image: 'gentle_cleanser.png',
        description: 'A soothing wash for sensitive skin. Gently removes impurities without stripping natural oils.'
    },
    {
        id: 'product-2',
        name: 'Glow Serum',
        price: '15000',
        image: 'glow_serum.png',
        description: 'Brighten your skin with Vitamin C. Reduces dark spots and boosts natural radiance.'
    },
    {
        id: 'product-3',
        name: 'Hydrating Moisturizer',
        price: '18500',
        image: 'moisturizing_cream.png',
        description: 'Deeply nourishes and locks in moisture for a plump, healthy-looking complexion.'
    },
    {
        id: 'product-4',
        name: 'Balancing Toner',
        price: '12000',
        image: 'balancing_toner.png',
        description: 'Refresh and prep your skin with botanical extracts that balance pH levels.'
    },
    {
        id: 'product-5',
        name: 'Daily Sunscreen SPF 50',
        price: '22000',
        image: 'sunscreen.png',
        description: 'Lightweight protection against UV rays, leaving a matte, non-greasy finish.'
    },
    {
        id: 'product-6',
        name: 'Advanced Night Repair Jar',
        price: '35000',
        image: 'moisturizing_cream.png',
        description: 'Intense overnight treatment to rejuvenate and restore skin texture.'
    }
];

// Open Checkout
function openCheckout() {
    closeCart();
    const modal = document.getElementById('checkoutModal');
    if (modal) {
        modal.style.display = 'flex';
        renderCheckout();
    }
}

function closeCheckout() {
    const modal = document.getElementById('checkoutModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function renderCheckout() {
    const checkoutContent = document.querySelector('.checkout-content');
    if (!checkoutContent) return;

    checkoutContent.innerHTML = `
        <div class="checkout-header">
            <h2>Checkout</h2>
            <button class="close-btn" onclick="closeCheckout()">✕</button>
        </div>
        <div class="checkout-container">
            <form class="checkout-form" onsubmit="handleOrder(event)">
                <div class="form-group">
                    <label>Full Name *</label>
                    <input type="text" id="fullname" required>
                </div>
                <div class="form-group">
                    <label>Email *</label>
                    <input type="email" id="email" required>
                </div>
                <div class="form-group">
                    <label>Phone *</label>
                    <input type="tel" id="phone" required>
                </div>
                <div class="form-group">
                    <label>Delivery Address *</label>
                    <textarea id="address" rows="3" required></textarea>
                </div>
                <button type="submit" class="submit-btn">Place Order - ₦${cart.getTotalPrice().toLocaleString()}</button>
            </form>
        </div>
    `;
}

function handleOrder(e) {
    e.preventDefault();
    const name = document.getElementById('fullname').value;
    alert(`Thank you, ${name}! Your order was placed successfully.`);
    cart.items = [];
    cart.saveCart();
    cart.updateCartCount();
    closeCheckout();
}

// Page Specific Initializations
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;

    // Products Page Logic
    if (path.includes('products.html')) {
        const addBtns = document.querySelectorAll('.add-to-cart-btn');
        addBtns.forEach(btn => {
            btn.onclick = () => {
                const id = btn.dataset.productId;
                const product = productsData.find(p => p.id === id);
                if (product) cart.addItem(product);
            };
        });
    }

});


