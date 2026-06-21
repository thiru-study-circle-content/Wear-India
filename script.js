import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// ==========================================
// 🔥 PASTE YOUR FIREBASE CONFIG HERE:
// ==========================================
const firebaseConfig = {
  apiKey: "AIzaSyAjOw1CuVs08352VPyASeLVjllLMeBfdcs",
  authDomain: "wear-india.firebaseapp.com",
  projectId: "wear-india",
  storageBucket: "wear-india.firebasestorage.app",
  messagingSenderId: "315146467669",
  appId: "1:315146467669:web:65691b78ed8f92e18d97dc",
  measurementId: "G-KFE2S8Z5H0"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.addEventListener('DOMContentLoaded', async () => {
    // ==========================================
    // 🔥 PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE:
    const GOOGLE_APPS_SCRIPT_URL = ""; 
    // ==========================================

    // ==========================================
    // EXPANDED PRODUCT CATALOG (18 items)
    // ==========================================
    const defaultProducts = [
        // Women
        { id: 1,  title: "Banarasi Silk Saree",        price: 2499, oldPrice: 4999, category: "women",       image: "https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?auto=format&fit=crop&w=500&q=80",  badge: "bestseller", rating: 4.8, reviews: 342 },
        { id: 2,  title: "Designer Bridal Lehenga",     price: 5999, oldPrice: 11999,category: "women",       image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=80",  badge: "sale",       rating: 4.9, reviews: 218 },
        { id: 3,  title: "Embroidered Anarkali Suit",   price: 1899, oldPrice: 3799, category: "women",       image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=500&q=80",  badge: "new",        rating: 4.6, reviews: 89  },
        { id: 4,  title: "Chanderi Cotton Saree",       price: 1299, oldPrice: 2599, category: "women",       image: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=500&q=80",  badge: "",           rating: 4.5, reviews: 156 },
        // Men
        { id: 5,  title: "Royal Silk Kurta Set",        price: 1999, oldPrice: 3999, category: "men",         image: "https://images.unsplash.com/photo-1597983073493-88cd35fc93b0?auto=format&fit=crop&w=500&q=80",  badge: "bestseller", rating: 4.7, reviews: 278 },
        { id: 6,  title: "Printed Linen Shirt",         price: 999,  oldPrice: 1999, category: "men",         image: "https://images.unsplash.com/photo-1596755094514-f87e32f85e23?auto=format&fit=crop&w=500&q=80",  badge: "sale",       rating: 4.4, reviews: 195 },
        { id: 7,  title: "Nehru Jacket with Kurta",     price: 2799, oldPrice: 5599, category: "men",         image: "https://images.unsplash.com/photo-1593030103066-0093718e7d68?auto=format&fit=crop&w=500&q=80",  badge: "new",        rating: 4.6, reviews: 67  },
        { id: 8,  title: "Cotton Chino Trousers",       price: 899,  oldPrice: 1799, category: "men",         image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=500&q=80",  badge: "",           rating: 4.3, reviews: 312 },
        // Kids
        { id: 9,  title: "Kids Festive Lehenga",        price: 1299, oldPrice: 2599, category: "kids",        image: "https://images.unsplash.com/photo-1621447504064-884081c7e9db?auto=format&fit=crop&w=500&q=80",  badge: "bestseller", rating: 4.8, reviews: 184 },
        { id: 10, title: "Boys Ethnic Sherwani",         price: 1499, oldPrice: 2999, category: "kids",        image: "https://images.unsplash.com/photo-1532054045558-8686d634db2b?auto=format&fit=crop&w=500&q=80",  badge: "new",        rating: 4.5, reviews: 92  },
        { id: 11, title: "Girls Pattu Pavadai",          price: 999,  oldPrice: 1999, category: "kids",        image: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?auto=format&fit=crop&w=500&q=80",  badge: "sale",       rating: 4.4, reviews: 143 },
        // Footwear
        { id: 12, title: "Traditional Mojaris",          price: 799,  oldPrice: 1599, category: "footwear",    image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=500&q=80",  badge: "bestseller", rating: 4.6, reviews: 267 },
        { id: 13, title: "Embroidered Kolhapuris",       price: 1199, oldPrice: 2399, category: "footwear",    image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=500&q=80",  badge: "new",        rating: 4.3, reviews: 78  },
        { id: 14, title: "Classic Juttis",               price: 699,  oldPrice: 1399, category: "footwear",    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=500&q=80",  badge: "",           rating: 4.2, reviews: 201 },
        // Accessories
        { id: 15, title: "Kundan Jewelry Set",           price: 1499, oldPrice: 2999, category: "accessories", image: "https://images.unsplash.com/photo-1599643478514-4a820cbf311e?auto=format&fit=crop&w=500&q=80",  badge: "bestseller", rating: 4.9, reviews: 356 },
        { id: 16, title: "Silk Dupatta Collection",      price: 599,  oldPrice: 1199, category: "accessories", image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=500&q=80",  badge: "sale",       rating: 4.5, reviews: 128 },
        { id: 17, title: "Oxidized Silver Earrings",     price: 399,  oldPrice: 799,  category: "accessories", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=500&q=80",  badge: "new",        rating: 4.7, reviews: 214 },
        { id: 18, title: "Hand-Painted Clutch Bag",      price: 899,  oldPrice: 1799, category: "accessories", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80",  badge: "",           rating: 4.4, reviews: 97  }
    ];

    // Load products from Google Sheets / LocalStorage / defaults
    let productsData = [];
    if (GOOGLE_APPS_SCRIPT_URL !== "") {
        try {
            const response = await fetch(GOOGLE_APPS_SCRIPT_URL);
            productsData = await response.json();
        } catch(err) {
            console.error("Failed to load products from Google Sheets", err);
        }
    }
    
    if (productsData.length === 0) {
        productsData = JSON.parse(localStorage.getItem('wearIndiaProducts'));
        if (!productsData || productsData.length === 0) {
            productsData = defaultProducts;
            localStorage.setItem('wearIndiaProducts', JSON.stringify(productsData));
        }
    }

    // ==========================================
    // DARK MODE
    // ==========================================
    const themeToggle = document.querySelector('.theme-toggle');
    const savedTheme = localStorage.getItem('wearIndiaTheme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    if (themeToggle) {
        themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
        themeToggle.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('wearIndiaTheme', next);
            themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
        });
    }

    // ==========================================
    // WISHLIST
    // ==========================================
    let wishlist = JSON.parse(localStorage.getItem('wearIndiaWishlist')) || [];

    function isInWishlist(productTitle) {
        return wishlist.some(item => item.title === productTitle);
    }

    function toggleWishlist(product) {
        const idx = wishlist.findIndex(item => item.title === product.title);
        if (idx > -1) {
            wishlist.splice(idx, 1);
            showToast('💔 Removed from wishlist');
        } else {
            wishlist.push(product);
            showToast('❤️ Added to wishlist!');
        }
        localStorage.setItem('wearIndiaWishlist', JSON.stringify(wishlist));
        updateWishlistIcons();
    }

    function updateWishlistIcons() {
        document.querySelectorAll('.wishlist-btn').forEach(btn => {
            const title = btn.getAttribute('data-title');
            if (isInWishlist(title)) {
                btn.classList.add('active');
                btn.textContent = '❤️';
            } else {
                btn.classList.remove('active');
                btn.textContent = '🤍';
            }
        });
    }

    // ==========================================
    // PRODUCT CARD GENERATION (Premium)
    // ==========================================
    const productGrid = document.getElementById('dynamic-product-grid');
    const newArrivalsGrid = document.getElementById('new-arrivals-grid');

    function generateStars(rating) {
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.5 ? 1 : 0;
        return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
    }

    function getDiscountPercent(price, oldPrice) {
        return Math.round(((oldPrice - price) / oldPrice) * 100);
    }

    function getBadgeHTML(badge) {
        if (!badge) return '';
        const classes = { new: 'badge-new', sale: 'badge-sale', bestseller: 'badge-bestseller' };
        const labels = { new: 'New', sale: 'Sale', bestseller: 'Bestseller' };
        return `<span class="product-badge ${classes[badge]}">${labels[badge]}</span>`;
    }

    const generateProductCards = (products) => {
        return products.map((product, index) => {
            const discount = getDiscountPercent(product.price, product.oldPrice);
            const rating = product.rating || 4.5;
            const reviews = product.reviews || 0;
            const wishlisted = isInWishlist(product.title);

            return `
            <div class="product-card" data-price="${product.price}" style="animation-delay: ${index * 0.08}s">
                <div class="product-img-wrapper">
                    ${getBadgeHTML(product.badge)}
                    <button class="wishlist-btn ${wishlisted ? 'active' : ''}" data-title="${product.title}" type="button">${wishlisted ? '❤️' : '🤍'}</button>
                    <div class="img-placeholder" style="background-image: url('${product.image}');"></div>
                    <div class="card-actions">
                        <button class="btn-cart" type="button">Add to Cart</button>
                        <button class="btn-buy" type="button">Buy Now</button>
                    </div>
                </div>
                <div class="product-info">
                    <h3>${product.title}</h3>
                    <div class="product-rating">
                        <span class="stars">${generateStars(rating)}</span>
                        <span class="count">(${reviews})</span>
                    </div>
                    <div class="product-pricing">
                        <span class="price">₹${product.price.toLocaleString('en-IN')}</span>
                        <span class="old-price">₹${product.oldPrice.toLocaleString('en-IN')}</span>
                        <span class="discount">${discount}% OFF</span>
                    </div>
                </div>
            </div>`;
        }).join('');
    };

    // Skeleton loader
    function showSkeletons(container, count = 4) {
        container.innerHTML = Array(count).fill(`
            <div class="skeleton-card">
                <div class="skeleton skeleton-img"></div>
                <div class="skeleton skeleton-text"></div>
                <div class="skeleton skeleton-text short"></div>
            </div>
        `).join('');
    }

    // Render Products
    if (productGrid) {
        showSkeletons(productGrid, 6);
        setTimeout(() => {
            const category = productGrid.getAttribute('data-category');
            let productsToRender = productsData;
            if (category !== 'all') {
                productsToRender = productsData.filter(p => p.category === category);
            }
            productGrid.innerHTML = generateProductCards(productsToRender);
            updateWishlistIcons();
        }, 400);
    }

    if (newArrivalsGrid) {
        showSkeletons(newArrivalsGrid, 4);
        setTimeout(() => {
            const newArrivals = [...productsData].sort((a, b) => b.id - a.id).slice(0, 4);
            newArrivalsGrid.innerHTML = generateProductCards(newArrivals);
            updateWishlistIcons();
        }, 600);
    }

    // ==========================================
    // HERO BANNER — Auto Slider with Dots
    // ==========================================
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        let heroImages = [
            "url('hero1.jpg')",
            "url('hero2.jpg')",
            "url('hero3.jpg')"
        ];
        
        const heroType = heroSection.getAttribute('data-hero-type');
        if (heroType === 'men') {
            heroImages = ["url('men1.jpg')", "url('men2.jpg')", "url('men3.jpg')"];
        } else if (heroType === 'kids') {
            heroImages = ["url('kids1.jpg')", "url('kids2.jpg')", "url('kids3.jpg')"];
        } else if (heroType === 'women') {
            heroImages = ["url('women1.jpg')", "url('women2.jpg')", "url('women3.jpg')"];
        }

        let currentHeroIndex = 0;

        // Create dot indicators
        const dotsContainer = heroSection.querySelector('.hero-dots');
        if (dotsContainer) {
            heroImages.forEach((_, i) => {
                const dot = document.createElement('button');
                dot.className = `dot${i === 0 ? ' active' : ''}`;
                dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
                dot.addEventListener('click', () => {
                    currentHeroIndex = i;
                    updateHeroImage();
                    resetSliderInterval();
                });
                dotsContainer.appendChild(dot);
            });
        }

        function updateHeroImage() {
            heroSection.style.backgroundImage = heroImages[currentHeroIndex];
            if (dotsContainer) {
                dotsContainer.querySelectorAll('.dot').forEach((dot, i) => {
                    dot.classList.toggle('active', i === currentHeroIndex);
                });
            }
        }

        updateHeroImage();

        let heroSliderInterval = setInterval(() => {
            currentHeroIndex = (currentHeroIndex + 1) % heroImages.length;
            updateHeroImage();
        }, 5000);

        const resetSliderInterval = () => {
            clearInterval(heroSliderInterval);
            heroSliderInterval = setInterval(() => {
                currentHeroIndex = (currentHeroIndex + 1) % heroImages.length;
                updateHeroImage();
            }, 5000);
        };

        // Manual Navigation
        const prevBtn = document.getElementById('hero-prev');
        const nextBtn = document.getElementById('hero-next');

        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => {
                currentHeroIndex = (currentHeroIndex - 1 + heroImages.length) % heroImages.length;
                updateHeroImage();
                resetSliderInterval();
            });

            nextBtn.addEventListener('click', () => {
                currentHeroIndex = (currentHeroIndex + 1) % heroImages.length;
                updateHeroImage();
                resetSliderInterval();
            });
        }
    }

    // ==========================================
    // SCROLL REVEAL (IntersectionObserver)
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // ==========================================
    // HAMBURGER MENU
    // ==========================================
    const hamburgerBtn = document.querySelector('.hamburger-btn');
    const mainNav = document.getElementById('main-nav');

    if (hamburgerBtn && mainNav) {
        hamburgerBtn.addEventListener('click', () => {
            mainNav.classList.toggle('nav-open');
            hamburgerBtn.textContent = mainNav.classList.contains('nav-open') ? '✕' : '☰';
        });
    }

    // ==========================================
    // CART SYSTEM
    // ==========================================
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    let cartCount = cartItems.length;

    function updateCartIcon() {
        const iconElement = document.querySelector('a[href="cart.html"]');
        if (iconElement && cartCount > 0) {
            iconElement.innerHTML = `🛒 <span class="cart-badge">${cartCount}</span>`;
        } else if (iconElement) {
            iconElement.innerHTML = `🛒`;
        }
    }

    updateCartIcon();

    // ==========================================
    // EXPLORE / SHOP NOW BUTTON
    // ==========================================
    const exploreBtn = document.getElementById('explore-btn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            const categoriesSection = document.getElementById('shop');
            if (categoriesSection) {
                categoriesSection.scrollIntoView({ behavior: 'smooth' });
            } else {
                window.location.href = 'women.html';
            }
        });
    }

    // ==========================================
    // GLOBAL CLICK DELEGATION
    // ==========================================
    document.addEventListener('click', (e) => {
        // Add to Cart
        if (e.target.classList.contains('btn-cart') && e.target.closest('.product-card')) {
            const card = e.target.closest('.product-card');
            const title = card.querySelector('h3').innerText;
            const priceEl = card.querySelector('.price');
            const price = parseInt(priceEl.textContent.replace(/[^0-9]/g, ''));
            const bgImage = card.querySelector('.img-placeholder').style.backgroundImage;
            const imgUrl = bgImage.replace(/^url\(["']?/, '').replace(/["']?\)$/, '');

            cartItems.push({ title, price, imgUrl });
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
            cartCount = cartItems.length;
            updateCartIcon();
            showToast('✅ Added to cart!');
        }

        // Buy Now
        if (e.target.classList.contains('btn-buy') && e.target.closest('.product-card')) {
            const card = e.target.closest('.product-card');
            const title = card.querySelector('h3').innerText;
            const priceEl = card.querySelector('.price');
            const price = parseInt(priceEl.textContent.replace(/[^0-9]/g, ''));
            const bgImage = card.querySelector('.img-placeholder').style.backgroundImage;
            const imgUrl = bgImage.replace(/^url\(["']?/, '').replace(/["']?\)$/, '');

            cartItems.push({ title, price, imgUrl });
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
            cartCount = cartItems.length;
            updateCartIcon();
            window.location.href = 'cart.html';
        }

        // Wishlist Toggle
        if (e.target.classList.contains('wishlist-btn')) {
            e.stopPropagation();
            const title = e.target.getAttribute('data-title');
            const product = productsData.find(p => p.title === title);
            if (product) {
                toggleWishlist(product);
            }
        }

        // Product Detail Navigation (click on image area)
        if (e.target.closest('.product-img-wrapper') && !e.target.classList.contains('btn-cart') && !e.target.classList.contains('btn-buy') && !e.target.classList.contains('wishlist-btn')) {
            const card = e.target.closest('.product-card');
            if (!card) return;
            
            const title = card.querySelector('h3').innerText;
            const priceEl = card.querySelector('.price');
            const price = parseInt(priceEl.textContent.replace(/[^0-9]/g, ''));
            const bgImage = card.querySelector('.img-placeholder').style.backgroundImage;
            const imgUrl = bgImage.replace(/^url\(["']?/, '').replace(/["']?\)$/, '');

            const fullProduct = productsData.find(p => p.title === title);
            const productData = { title, price, imgUrl, description: fullProduct ? fullProduct.description : '' };
            localStorage.setItem('currentProduct', JSON.stringify(productData));
            window.location.href = 'product.html';
        }
    });

    // ==========================================
    // TOAST NOTIFICATIONS
    // ==========================================
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerText = message;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.classList.add('hide');
            setTimeout(() => toast.remove(), 350);
        }, 3000);
    }

    // ==========================================
    // BACK TO TOP BUTTON
    // ==========================================
    const backTopBtn = document.querySelector('.fab-top');
    if (backTopBtn) {
        window.addEventListener('scroll', () => {
            backTopBtn.classList.toggle('visible', window.scrollY > 500);
        });
        backTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==========================================
    // CART PAGE
    // ==========================================
    const cartContainer = document.getElementById('cart-items-container');
    const cartTotalEl = document.getElementById('cart-total-price');
    
    if (cartContainer) {
        renderCart();
    }

    function renderCart() {
        cartContainer.innerHTML = '';
        let total = 0;

        if (cartItems.length === 0) {
            cartContainer.innerHTML = `
                <div style="text-align: center; padding: 4rem 2rem;">
                    <p style="font-size: 3rem; margin-bottom: 1rem;">🛒</p>
                    <h3 style="font-family: var(--font-display); font-size: 1.5rem; margin-bottom: 0.5rem;">Your cart is empty</h3>
                    <p style="color: var(--text-muted); margin-bottom: 2rem;">Looks like you haven't added anything yet.</p>
                    <a href="index.html" class="btn-primary" style="display: inline-flex; text-decoration: none;">Start Shopping</a>
                </div>`;
            if (cartTotalEl) cartTotalEl.innerText = '₹0';
            return;
        }

        cartItems.forEach((item, index) => {
            total += item.price;
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML = `
                <img src="${item.imgUrl}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-details">
                    <h3>${item.title}</h3>
                    <p>₹${item.price.toLocaleString('en-IN')}</p>
                </div>
                <button class="remove-item-btn" data-index="${index}">🗑️ Remove</button>
            `;
            cartContainer.appendChild(itemDiv);
        });

        if (cartTotalEl) cartTotalEl.innerText = `₹${total.toLocaleString('en-IN')}`;

        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.target.getAttribute('data-index');
                cartItems.splice(index, 1);
                localStorage.setItem('cartItems', JSON.stringify(cartItems));
                cartCount = cartItems.length;
                updateCartIcon();
                renderCart();
                showToast('🗑️ Item removed');
            });
        });
    }

    // Checkout Form & Google Sheets Logic
    const proceedCheckoutBtn = document.getElementById('proceed-checkout-btn');
    const checkoutFormContainer = document.getElementById('checkout-form-container');
    const checkoutForm = document.getElementById('checkout-form');

    if (proceedCheckoutBtn && checkoutFormContainer) {
        proceedCheckoutBtn.addEventListener('click', () => {
            if (cartItems.length === 0) {
                showToast('🛒 Your cart is empty!');
                return;
            }
            checkoutFormContainer.style.display = 'block';
            proceedCheckoutBtn.style.display = 'none';
        });
    }

    if (checkoutForm) {
        checkoutForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const orderData = {
                name: document.getElementById('cust-name').value,
                phone: document.getElementById('cust-phone').value,
                address: document.getElementById('cust-address').value,
                items: cartItems,
                total: cartItems.reduce((sum, item) => sum + item.price, 0)
            };

            if (GOOGLE_APPS_SCRIPT_URL !== "") {
                const placeOrderBtn = document.getElementById('place-order-btn');
                placeOrderBtn.innerText = "Processing...";
                await fetch(GOOGLE_APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: JSON.stringify(orderData) });
            } else {
                // Saved locally
            }
            
            showToast('🎉 Order placed successfully!');
            cartItems = [];
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
            setTimeout(() => window.location.href = 'index.html', 1500);
        });
    }

    // ==========================================
    // SEARCH & FILTER
    // ==========================================
    const searchInput = document.querySelector('.search-bar input');
    const priceFilter = document.getElementById('price-filter');

    function applyFilters() {
        const searchText = searchInput ? searchInput.value.toLowerCase() : '';
        const maxPrice = (priceFilter && priceFilter.value !== "all") ? parseInt(priceFilter.value) : Infinity;

        document.querySelectorAll('.product-card').forEach(card => {
            const titleElement = card.querySelector('h3');
            if (!titleElement) return;

            const title = titleElement.innerText.toLowerCase();
            const price = parseInt(card.getAttribute('data-price'));

            const matchesSearch = title.includes(searchText);
            const matchesPrice = price <= maxPrice;

            card.style.display = (matchesSearch && matchesPrice) ? '' : 'none';
        });
    }

    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (priceFilter) priceFilter.addEventListener('change', applyFilters);

    // ==========================================
    // PRODUCT DETAIL PAGE
    // ==========================================
    const productDetailContainer = document.getElementById('product-detail-container');
    if (productDetailContainer) {
        const product = JSON.parse(localStorage.getItem('currentProduct'));
        if (product) {
            productDetailContainer.innerHTML = `
                <div class="product-detail-card">
                    <div class="product-detail-img" style="background-image: url('${product.imgUrl}')"></div>
                    <div class="product-detail-info">
                        <h2>${product.title}</h2>
                        <p class="detail-price">₹${product.price.toLocaleString('en-IN')}</p>
                        ${product.description ? `<p class="detail-desc">${product.description}</p>` : '<p class="detail-desc">Premium quality, handcrafted with care. Made with finest Indian fabrics and traditional craftsmanship.</p>'}
                        <div class="size-selector">
                            <h4>Select Size</h4>
                            <div class="size-options">
                                <button type="button">XS</button>
                                <button type="button">S</button>
                                <button type="button" class="selected">M</button>
                                <button type="button">L</button>
                                <button type="button">XL</button>
                            </div>
                        </div>
                        <div class="product-detail-actions">
                            <button class="btn-cart btn-secondary" type="button">Add to Cart</button>
                            <button class="btn-buy btn-primary" type="button">Buy Now</button>
                        </div>
                    </div>
                </div>
            `;
            
            // Size selector
            productDetailContainer.querySelectorAll('.size-options button').forEach(btn => {
                btn.addEventListener('click', () => {
                    productDetailContainer.querySelectorAll('.size-options button').forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                });
            });

            // Add to cart on detail page
            const detailCartBtn = productDetailContainer.querySelector('.btn-cart');
            if(detailCartBtn) {
                detailCartBtn.addEventListener('click', () => {
                    cartItems.push(product);
                    localStorage.setItem('cartItems', JSON.stringify(cartItems));
                    cartCount = cartItems.length;
                    updateCartIcon();
                    showToast('✅ Added to cart!');
                });
            }

            const detailBuyBtn = productDetailContainer.querySelector('.btn-buy');
            if(detailBuyBtn) {
                detailBuyBtn.addEventListener('click', () => {
                    cartItems.push(product);
                    localStorage.setItem('cartItems', JSON.stringify(cartItems));
                    cartCount = cartItems.length;
                    updateCartIcon();
                    window.location.href = 'cart.html';
                });
            }
        } else {
            productDetailContainer.innerHTML = '<p style="text-align: center; font-size: 1.2rem; padding: 4rem;">Product not found.</p>';
        }
    }

    // ==========================================
    // FIREBASE AUTH
    // ==========================================
    const authIcons = document.querySelectorAll('.header-actions a[title="Login"], .header-actions a[title="Logout"]');

    function updateAuthUI(user) {
        const isLocalAdmin = localStorage.getItem('wearIndiaAdminLoggedIn') === 'true';
        authIcons.forEach(icon => {
            if (user || isLocalAdmin) {
                icon.title = "Logout";
                icon.href = "#";
                icon.innerHTML = "🚪";
            } else {
                icon.title = "Login";
                icon.href = "login.html";
                icon.innerHTML = "👤";
            }
        });
    }
    
    onAuthStateChanged(auth, (user) => {
        updateAuthUI(user);
        
        // Admin Panel Protection
        const isAdminPage = window.location.pathname.includes('admin.html');
        
        // 🔥 REPLACE THIS with the email you used to sign up as the admin
        const ADMIN_EMAIL = "admin@wearindia.com"; 

        if (isAdminPage) {
            const isLocalAdmin = localStorage.getItem('wearIndiaAdminLoggedIn') === 'true';
            if (isLocalAdmin) {
                document.body.style.display = 'block';
            } else if (!user) {
                window.location.href = 'login.html';
            } else if (user.email !== ADMIN_EMAIL) {
                alert("Access Denied: You do not have admin privileges.");
                window.location.href = 'index.html';
            } else {
                document.body.style.display = 'block';
            }
        }
    });

    // Handle Logout Click
    document.addEventListener('click', async (e) => {
        const logoutBtn = e.target.closest('a[title="Logout"]');
        if (logoutBtn) {
            e.preventDefault();
            localStorage.removeItem('wearIndiaAdminLoggedIn');
            try {
                await signOut(auth);
                showToast('👋 Logged out successfully!');
                setTimeout(() => window.location.href = 'index.html', 1000);
            } catch (error) {
                showToast('👋 Logged out!');
                setTimeout(() => window.location.href = 'index.html', 1000);
            }
        }
    });

    // Dev Admin Bypass Click
    const devAdminBtn = document.getElementById('dev-admin-btn');
    if (devAdminBtn) {
        devAdminBtn.addEventListener('click', () => {
            localStorage.setItem('wearIndiaAdminLoggedIn', 'true');
            showToast('🔑 Dev Admin Access Granted!');
            setTimeout(() => window.location.href = 'admin.html', 1000);
        });
    }

    // Firebase Login Form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            try {
                await signInWithEmailAndPassword(auth, email, password);
                showToast('✅ Logged in successfully!');
                setTimeout(() => window.location.href = 'index.html', 1500);
            } catch (error) {
                showToast('❌ Login Failed: ' + error.message);
            }
        });
    }

    // Firebase Signup Form
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            try {
                await createUserWithEmailAndPassword(auth, email, password);
                showToast('🎉 Account created successfully!');
                setTimeout(() => window.location.href = 'index.html', 1500);
            } catch (error) {
                showToast('❌ Signup Failed: ' + error.message);
            }
        });
    }

    // ==========================================
    // ADMIN PANEL
    // ==========================================
    const adminForm = document.getElementById('add-product-form');
    const adminTableBody = document.getElementById('admin-product-table-body');

    if (adminForm && adminTableBody) {
        function renderAdminTable() {
            adminTableBody.innerHTML = productsData.map((product, index) => `
                <tr>
                    <td><img src="${product.image}" alt="${product.title}" style="width: 50px; height: 50px; object-fit: cover; background-color: var(--bg-secondary); border-radius: 4px;"></td>
                    <td>${product.title}</td>
                    <td>₹${product.price}</td>
                    <td>${product.category}</td>
                    <td><button class="remove-item-btn" data-index="${index}" style="color: #E74C3C; font-weight: bold; cursor: pointer;">Delete</button></td>
                </tr>
            `).join('');

            document.querySelectorAll('.remove-item-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const index = e.target.getAttribute('data-index');
                    productsData.splice(index, 1);
                    localStorage.setItem('wearIndiaProducts', JSON.stringify(productsData));
                    renderAdminTable();
                    showToast('🗑️ Product deleted!');
                });
            });
        }

        renderAdminTable();

        adminForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let imageUrl = document.getElementById('product-image').value;
            
            if (imageUrl.includes('drive.google.com/file/d/')) {
                const fileId = imageUrl.split('/d/')[1].split('/')[0];
                imageUrl = `https://drive.google.com/uc?export=view&id=${fileId}`;
            }

            const newProduct = {
                id: Date.now(),
                title: document.getElementById('product-title').value,
                price: parseInt(document.getElementById('product-price').value),
                oldPrice: parseInt(document.getElementById('product-old-price').value),
                category: document.getElementById('product-category').value,
                image: imageUrl,
                description: document.getElementById('product-description').value,
                badge: "",
                rating: 4.5,
                reviews: 0
            };

            if (GOOGLE_APPS_SCRIPT_URL !== "") {
                fetch(GOOGLE_APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: JSON.stringify({ action: "addProduct", product: newProduct }) });
            }

            productsData.push(newProduct);
            localStorage.setItem('wearIndiaProducts', JSON.stringify(productsData));
            
            renderAdminTable();
            adminForm.reset();
            showToast('✅ Product added successfully!');
        });

        const resetBtn = document.getElementById('reset-db-btn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                if(confirm("Are you sure you want to reset all products to default?")) {
                    localStorage.removeItem('wearIndiaProducts');
                    window.location.reload();
                }
            });
        }
    }

    // ==========================================
    // NEWSLETTER FORM
    // ==========================================
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input');
            if (emailInput.value) {
                showToast('🎉 Thanks for subscribing!');
                emailInput.value = '';
            }
        });
    }
});
