// Alb-Energy Main JavaScript File

// Global Variables
let wishlist = JSON.parse(localStorage.getItem('alb-energy-wishlist')) || [];
let products = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', async function () {
    await initializeApp();
    initializeScrollAnimations();
});

function initializeScrollAnimations() {
    // Add CSS for animations if not present
    if (!document.getElementById('animation-styles')) {
        const style = document.createElement('style');
        style.id = 'animation-styles';
        style.textContent = `
            .reveal {
                opacity: 0;
                transform: translateY(30px);
                transition: all 0.8s ease-out;
            }
            .reveal.active {
                opacity: 1;
                transform: translateY(0);
            }
            .stagger-delay-1 { transition-delay: 0.1s; }
            .stagger-delay-2 { transition-delay: 0.2s; }
            .stagger-delay-3 { transition-delay: 0.3s; }
        `;
        document.head.appendChild(style);
    }

    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px"
    });

    reveals.forEach(reveal => revealObserver.observe(reveal));
}

function initializeApp() {
    // Load products data
    loadProducts().then(() => {
        // Update wishlist counter
        updateWishlistCounter();

        // Initialize mobile menu
        initializeMobileMenu();

        // Initialize page-specific functionality
        const currentPage = getCurrentPage();

        switch (currentPage) {
            case 'index':
                initializeHomePage();
                break;
            case 'catalog':
                if (typeof initializeCatalogPage === 'function') initializeCatalogPage();
                break;
            case 'wishlist':
                if (typeof initializeWishlistPage === 'function') initializeWishlistPage();
                break;
            case 'admin':
                if (typeof initializeAdminPage === 'function') initializeAdminPage();
                break;
        }
    });

    // Update wishlist counter
    updateWishlistCounter();

    // Initialize mobile menu
    initializeMobileMenu();

    // Initialize page-specific functionality
    const currentPage = getCurrentPage();

    switch (currentPage) {
        case 'index':
            initializeHomePage();
            break;
        case 'catalog':
            initializeCatalogPage();
            break;
        case 'wishlist':
            initializeWishlistPage();
            break;
        case 'admin':
            initializeAdminPage();
            break;
    }
}

function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('catalog.html')) return 'catalog';
    if (path.includes('wishlist.html')) return 'wishlist';
    if (path.includes('about.html')) return 'about';
    if (path.includes('admin.html')) return 'admin';
    return 'index';
}

// Product Data
async function loadProducts() {
    try {
        const response = await fetch('/api/products');
        if (!response.ok) throw new Error('Failed to load products');
        products = await response.json();

        // Trigger UI updates if needed (for async loading)
        const event = new CustomEvent('productsLoaded');
        document.dispatchEvent(event);
    } catch (error) {
        console.error('Error loading products:', error);
        products = []; // Fallback
    }
}

// Mobile Menu
function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function () {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

// Wishlist Functions
function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const existingItem = wishlist.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            wishlist.push({
                ...product,
                quantity: 1
            });
        }

        saveWishlist();
        updateWishlistCounter();
        showNotification('Produkti u shtua në wishlist!', 'success');
    }
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    saveWishlist();
    updateWishlistCounter();

    // If on wishlist page, refresh the display
    if (getCurrentPage() === 'wishlist') {
        displayWishlistItems();
    }
}

function updateWishlistQuantity(productId, newQuantity) {
    const item = wishlist.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromWishlist(productId);
        } else {
            item.quantity = newQuantity;
            saveWishlist();
            updateWishlistCounter();
        }
    }
}

function saveWishlist() {
    localStorage.setItem('alb-energy-wishlist', JSON.stringify(wishlist));
}

function updateWishlistCounter() {
    const counter = document.getElementById('wishlist-counter');
    if (counter) {
        const totalItems = wishlist.reduce((sum, item) => sum + item.quantity, 0);
        counter.textContent = totalItems;
        counter.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// WhatsApp Integration
function sendWishlistToWhatsApp() {
    if (wishlist.length === 0) {
        showNotification('Wishlist është bosh!', 'error');
        return;
    }

    const phoneNumber = '355683103828'; // Replace with actual phone number
    let message = 'Përshëndetje Alb-Energy! Jam i interesuar për këto produkte:%0A%0A';

    wishlist.forEach((item, index) => {
        message += `${index + 1}. ${item.name} (${item.quantity} copë)%0A`;
    });

    message += '%0AJu lutem më kontaktoni për më shumë informacione.';

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
}

// Notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform transition-all duration-300 translate-x-full`;

    switch (type) {
        case 'success':
            notification.classList.add('bg-green-500', 'text-white');
            break;
        case 'error':
            notification.classList.add('bg-red-500', 'text-white');
            break;
        default:
            notification.classList.add('bg-blue-500', 'text-white');
    }

    notification.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button class="ml-4 text-white hover:text-gray-200" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Home Page Initialization
function initializeHomePage() {
    displayFeaturedProducts();
}

function displayFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;

    // Show first 6 products as featured
    const featuredProducts = products.slice(0, 6);

    container.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
}

// Product Card Template
function createProductCard(product) {
    return `
        <div class="product-card shadow-lg">
            <div class="aspect-w-16 aspect-h-12 bg-gray-200">
                <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
            </div>
            <div class="p-6">
                <h3 class="font-heading text-xl font-bold mb-2">${product.name}</h3>
                <p class="text-gray-600 mb-4">${product.description}</p>
                <div class="mb-4">
                    ${product.category === 'solar' ?
            `<span class="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">${product.specs.power}</span>` :
            `<span class="inline-block bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">${product.specs.capacity}</span>`
        }
                    <span class="inline-block bg-gray-100 text-gray-800 text-sm px-3 py-1 rounded-full ml-2">${product.brand}</span>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-2xl font-bold text-primary">${product.price}</span>
                    <button onclick="addToWishlist(${product.id})" class="btn-primary px-4 py-2 rounded-lg font-medium">
                        <i class="fas fa-heart mr-2"></i>Shto në Wishlist
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Utility Functions
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export functions for global access
window.addToWishlist = addToWishlist;
window.removeFromWishlist = removeFromWishlist;
window.updateWishlistQuantity = updateWishlistQuantity;
window.sendWishlistToWhatsApp = sendWishlistToWhatsApp;
window.showNotification = showNotification;