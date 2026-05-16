// Expanded Product Data (8 per category)
const products = [
    // MEN'S COLLECTION
    { id: 1, name: "Sonic-G Pro", price: 189, category: "Men", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600", stock: 5 },
    { id: 2, name: "Stealth Knight", price: 210, category: "Men", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600", stock: 0 },
    { id: 3, name: "Midnight Racer", price: 175, category: "Men", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600", stock: 10 },
    { id: 4, name: "Urban Titan", price: 195, category: "Men", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600", stock: 3 },
    { id: 5, name: "Carbon X", price: 240, category: "Men", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600", stock: 7 },
    { id: 6, name: "Desert Storm", price: 155, category: "Men", image: "https://images.unsplash.com/photo-1587563876162-4c0004104921?w=600", stock: 12 },
    { id: 7, name: "Atlas Runner", price: 180, category: "Men", image: "https://images.unsplash.com/photo-1549298913-92144704074c?w=600", stock: 8 },
    { id: 8, name: "Legacy Air", price: 200, category: "Men", image: "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=600", stock: 6 },

    // WOMEN'S COLLECTION
    { id: 9, name: "Aura Cloud", price: 160, category: "Women", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600", stock: 8 },
    { id: 10, name: "Vogue Elite", price: 195, category: "Women", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600", stock: 4 },
    { id: 11, name: "Arctic Peak", price: 165, category: "Women", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600", stock: 12 },
    { id: 12, name: "Stellar Mist", price: 170, category: "Women", image: "https://images.unsplash.com/photo-1460353581641-37b6a66c4a3e?w=600", stock: 5 },
    { id: 13, name: "Rose Quartz", price: 185, category: "Women", image: "https://images.unsplash.com/photo-1515955656352-a1fe33828d91?w=600", stock: 9 },
    { id: 14, name: "Ocean Breeze", price: 150, category: "Women", image: "https://images.unsplash.com/photo-1509491394135-042fd267abb6?w=600", stock: 11 },
    { id: 15, name: "Lavish Bloom", price: 220, category: "Women", image: "https://images.unsplash.com/photo-1605733513597-68f6d6350d73?w=600", stock: 2 },
    { id: 16, name: "Glimmer Step", price: 140, category: "Women", image: "https://images.unsplash.com/photo-1560343090-504c5525bc71?w=600", stock: 15 },

    // KIDS' COLLECTION
    { id: 17, name: "Junior Dash", price: 85, category: "Kids", image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600", stock: 12 },
    { id: 18, name: "Skywalker", price: 75, category: "Kids", image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=600", stock: 15 },
    { id: 19, name: "Turbo Kid", price: 90, category: "Kids", image: "https://images.unsplash.com/photo-1588099768531-a72d4a198538?w=600", stock: 8 },
    { id: 20, name: "Pixel Jump", price: 65, category: "Kids", image: "https://images.unsplash.com/photo-1595341888016-a1488c14f605?w=600", stock: 20 },
    { id: 21, name: "Dino Stomp", price: 70, category: "Kids", image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?w=600", stock: 10 },
    { id: 22, name: "Neon Glow", price: 95, category: "Kids", image: "https://images.unsplash.com/photo-1511556820411-451493be9f81?w=600", stock: 5 },
    { id: 23, name: "Bolt Runner", price: 80, category: "Kids", image: "https://images.unsplash.com/photo-1515347619222-263e196af5c7?w=600", stock: 18 },
    { id: 24, name: "Flash Kid", price: 110, category: "Kids", image: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=600", stock: 6 }
];

let cart = [];
let currentCategory = 'Home';

// Initialize Lucide Icons
lucide.createIcons();

// DOM Elements
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const cartCount = document.getElementById('cart-count');
const header = document.getElementById('main-header');
const themeToggle = document.getElementById('theme-toggle');
const navLinks = document.querySelectorAll('.nav-link');

// Set current category based on body attribute (for multi-page support)
const bodyCategory = document.body.getAttribute('data-category');
if (bodyCategory) {
    currentCategory = bodyCategory;
}

// Theme Management
if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
} else {
    document.documentElement.classList.remove('dark');
}

themeToggle.addEventListener('click', () => {
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        localStorage.theme = 'light';
    } else {
        document.documentElement.classList.add('dark');
        localStorage.theme = 'dark';
    }
    lucide.createIcons();
});

// Navigation Logic
navLinks.forEach(link => {
    const linkCategory = link.innerText;
    
    // Set active class based on currentCategory
    if (linkCategory === currentCategory) {
        link.classList.add('active', 'text-electric-blue');
        link.classList.remove('text-gray-600', 'dark:text-gray-400');
    } else {
        link.classList.remove('active', 'text-electric-blue');
        link.classList.add('text-gray-600', 'dark:text-gray-400');
    }

    link.addEventListener('click', (e) => {
        // If it's a real link (has href and not just '#'), let it navigate
        const href = link.getAttribute('href');
        if (href && href !== '#') {
            return;
        }

        e.preventDefault();
        currentCategory = linkCategory;
        
        // Update active link styling for single-page feel if still on same page
        navLinks.forEach(l => {
            l.classList.remove('active', 'text-electric-blue');
            l.classList.add('text-gray-600', 'dark:text-gray-400');
        });
        link.classList.add('active', 'text-electric-blue');
        link.classList.remove('text-gray-600', 'dark:text-gray-400');

        renderProducts();
    });
});

// Render Products
function renderProducts(searchQuery = '') {
    let filtered = products;

    // Filter by Category
    if (currentCategory !== 'Home') {
        filtered = products.filter(p => p.category === currentCategory);
    }

    // Filter by Search
    if (searchQuery) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
            p.category.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    productGrid.innerHTML = filtered.map(product => `
        <div class="product-card bg-white dark:bg-dark-card rounded-3xl p-6 relative group overflow-hidden border border-gray-100 dark:border-white/5 hover:border-electric-blue/20 transition-all duration-300 shadow-sm hover:shadow-xl">
            <div class="bg-gray-100 dark:bg-white/5 rounded-2xl h-64 flex items-center justify-center mb-6 overflow-hidden">
                <img src="${product.image}" alt="${product.name}" class="w-4/5 h-auto object-contain drop-shadow-xl">
            </div>
            <div class="space-y-1">
                <p class="text-xs font-bold text-electric-blue uppercase tracking-widest">${product.category}</p>
                <h3 class="text-xl font-black tracking-tight dark:text-white">${product.name}</h3>
                <div class="flex items-center justify-between pt-4">
                    <span class="text-2xl font-bold text-black dark:text-white">$${product.price.toFixed(2)}</span>
                    <button 
                        onclick="addToCart(event, ${product.id})" 
                        ${product.stock === 0 ? 'disabled' : ''}
                        class="px-6 py-2.5 rounded-full font-bold text-sm transition-all
                        ${product.stock === 0 
                            ? 'bg-gray-200 dark:bg-white/10 text-gray-400 cursor-not-allowed' 
                            : 'bg-black dark:bg-white dark:text-black text-white hover:bg-electric-blue dark:hover:bg-electric-blue dark:hover:text-white shadow-lg shadow-black/5 hover:shadow-electric-blue/20'}"
                    >
                        ${product.stock === 0 ? 'Out of Stock' : 'Buy Now'}
                    </button>
                </div>
            </div>
            ${product.stock > 0 && product.stock < 5 ? `<span class="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase">Only ${product.stock} Left</span>` : ''}
        </div>
    `).join('');
}

// Add to Cart
function addToCart(event, productId) {
    const product = products.find(p => p.id === productId);
    if (product && product.stock > 0) {
        cart.push(product);
        updateCartUI();
        
        const btn = event.currentTarget;
        const originalText = btn.innerText;
        btn.innerText = 'Added!';
        btn.classList.add('bg-green-500');
        btn.classList.remove('bg-black', 'dark:bg-white');
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.classList.remove('bg-green-500');
            btn.classList.add('bg-black', 'dark:bg-white');
        }, 1500);
    }
}

function updateCartUI() {
    cartCount.innerText = cart.length;
    if (cart.length > 0) {
        cartCount.classList.remove('hidden');
        cartCount.classList.add('flex', 'items-center', 'justify-center');
    } else {
        cartCount.classList.add('hidden');
    }
}

searchInput.addEventListener('input', (e) => {
    renderProducts(e.target.value);
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Initial Render
renderProducts();
