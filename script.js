// Product Data
const products = [
    {
        id: 1,
        name: 'Rolex Submariner',
        brand: 'Rolex',
        year: '1965',
        price: 28500,
        image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
        description: 'Iconic dive watch with patina dial'
    },
    {
        id: 2,
        name: 'Omega Speedmaster',
        brand: 'Omega',
        year: '1969',
        price: 15750,
        image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
        description: 'Moonwatch chronograph, legendary heritage'
    },
    {
        id: 3,
        name: 'Patek Philippe Calatrava',
        brand: 'Patek Philippe',
        year: '1972',
        price: 42000,
        image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
        description: 'Elegant dress watch, timeless design'
    },
    {
        id: 4,
        name: 'Cartier Tank',
        brand: 'Cartier',
        year: '1978',
        price: 12500,
        image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
        description: 'Art Deco masterpiece, refined elegance'
    },
    {
        id: 5,
        name: 'Audemars Piguet Royal Oak',
        brand: 'Audemars Piguet',
        year: '1980',
        price: 58000,
        image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
        description: 'Revolutionary luxury sports watch'
    },
    {
        id: 6,
        name: 'Jaeger-LeCoultre Reverso',
        brand: 'Jaeger-LeCoultre',
        year: '1985',
        price: 18900,
        image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
        description: 'Reversible case, Art Deco inspiration'
    }
];

// Shopping Cart
let cart = [];

// Initialize
document.addEventListener('DOMContentLoaded', function () {
    renderProducts();
    updateCart();

    // Cart toggle
    document.getElementById('cart-toggle').addEventListener('click', openCart);
    document.getElementById('close-cart').addEventListener('click', closeCart);
    document.getElementById('cart-overlay').addEventListener('click', closeCart);
});

function renderProducts() {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = products.map(product => `
        <div class="product-card card-glass rounded-2xl overflow-hidden">
            <div class="aspect-square bg-white p-8">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-contain" id="product-img-${product.id}">
            </div>
            <div class="p-6">
                <div class="flex justify-between items-start mb-2">
                    <div>
                        <p class="text-sm text-gray-400">${product.brand} • ${product.year}</p>
                        <h3 class="text-xl font-bold text-white mt-1">${product.name}</h3>
                    </div>
                </div>
                <p class="text-gray-300 text-sm mb-4">${product.description}</p>
                <div class="flex justify-between items-center">
                    <span class="text-2xl font-bold price-tag">$${product.price.toLocaleString()}</span>
                    <button onclick="addToCart(${product.id})" class="btn-primary text-white font-semibold px-6 py-3 rounded-lg">
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Load actual images after rendering
    loadProductImages();
}

function loadProductImages() {
    const imageMap = {
        1: 'images/rolex_submariner_1767810993748.png',
        2: 'images/omega_speedmaster_1767811009725.png',
        3: 'images/patek_calatrava_1767811024943.png',
        4: 'images/cartier_tank_1767811041275.png',
        5: 'images/ap_royal_oak_1767811057303.png',
        6: 'images/jlc_reverso_1767811073764.png'
    };

    Object.keys(imageMap).forEach(id => {
        const img = document.getElementById(`product-img-${id}`);
        if (img) {
            img.src = imageMap[id];
        }
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    openCart();

    // Visual feedback
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = 'Added!';
    button.style.background = 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)';
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
    }, 1000);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const cartSummary = document.getElementById('cart-summary');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Update cart count badge
    if (totalItems > 0) {
        cartCount.textContent = totalItems;
        cartCount.classList.remove('hidden');
    } else {
        cartCount.classList.add('hidden');
    }

    // Update cart items
    if (cart.length === 0) {
        emptyCart.classList.remove('hidden');
        cartSummary.classList.add('hidden');
        cartItems.innerHTML = '';
    } else {
        emptyCart.classList.add('hidden');
        cartSummary.classList.remove('hidden');

        cartItems.innerHTML = cart.map(item => `
            <div class="card-glass rounded-lg p-4">
                <div class="flex gap-4">
                    <div class="w-20 h-20 bg-white rounded-lg flex-shrink-0 p-2">
                        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-contain" id="cart-img-${item.id}">
                    </div>
                    <div class="flex-1">
                        <h4 class="text-white font-semibold">${item.name}</h4>
                        <p class="text-gray-400 text-sm">${item.brand}</p>
                        <p class="text-white font-bold mt-1">$${item.price.toLocaleString()}</p>
                    </div>
                </div>
                <div class="flex justify-between items-center mt-4">
                    <div class="flex items-center gap-3">
                        <button onclick="updateQuantity(${item.id}, -1)" class="w-8 h-8 rounded-full bg-white bg-opacity-10 hover:bg-opacity-20 flex items-center justify-center text-white">
                            −
                        </button>
                        <span class="text-white font-semibold w-8 text-center">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)" class="w-8 h-8 rounded-full bg-white bg-opacity-10 hover:bg-opacity-20 flex items-center justify-center text-white">
                            +
                        </button>
                    </div>
                    <button onclick="removeFromCart(${item.id})" class="text-red-400 hover:text-red-300 text-sm">
                        Remove
                    </button>
                </div>
            </div>
        `).join('');

        // Load cart images
        cart.forEach(item => {
            const img = document.getElementById(`cart-img-${item.id}`);
            if (img) {
                const imageMap = {
                    1: 'images/rolex_submariner_1767810993748.png',
                    2: 'images/omega_speedmaster_1767811009725.png',
                    3: 'images/patek_calatrava_1767811024943.png',
                    4: 'images/cartier_tank_1767811041275.png',
                    5: 'images/ap_royal_oak_1767811057303.png',
                    6: 'images/jlc_reverso_1767811073764.png'
                };
                img.src = imageMap[item.id];
            }
        });
    }

    cartTotal.textContent = `$${totalPrice.toLocaleString()}`;
}

function openCart() {
    document.getElementById('cart-sidebar').classList.add('open');
    document.getElementById('cart-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cart-sidebar').classList.remove('open');
    document.getElementById('cart-overlay').classList.remove('active');
    document.body.style.overflow = '';
}
