
        let cart = [];
        let wishlist = [];
        let currentPage = 'home';

        const pages = {
            home: document.getElementById('homePage'),
            about: document.getElementById('aboutPage'),
            contact: document.getElementById('contactPage'),
            Home: null,
            Makeup: null,
            skincare: null,
            Fragrances: null,
            hair: null,
        };

        function showPage(pageName) {
    
            document.querySelectorAll('.page-content').forEach(page => {
                page.classList.remove('active');
            });

            if (pages[pageName]) {
                pages[pageName].classList.add('active');
                currentPage = pageName;
            } else {
                createCategoryPage(pageName);
            }

            history.pushState({page: pageName}, '', `#${pageName}`);
            window.scrollTo({top: 0, behavior: 'smooth'});
        }

        function createCategoryPage(category) {
            const existingPage = document.getElementById('dynamicPage');
            if (existingPage) {
                existingPage.remove();
            }


            const pageContent = document.createElement('div');
            pageContent.className = 'page-content active';
            pageContent.id = 'dynamicPage';

            const categoryData = {
    home: {
        title: 'Home',
        subtitle: 'Discover the Latest Beauty Innovations',
        description: 'Be the first to try our newest products from top beauty brands'
    },
    makeup: {
        title: 'Makeup',
        subtitle: 'Luxury Beauty from Top Designers',
        description: 'Explore our curated collection of premium beauty brands',
        subcategories: ['Face', 'Eyes', 'Lips', 'Nails', 'Tools & Brushes']
    },
    skincare: {
        title: 'Skin Care',
        subtitle: 'Nourish Your Skin',
        description: 'Transform your skin with our premium skincare collection',
        subcategories: ['Cleansers', 'Toners', 'Moisturizers', 'Serums & Oils', 'Face Masks', 'Sunscreens']
    },
    fragrances: {
        title: 'Fragrances',
        subtitle: 'Express Your Beauty',
        description: 'Create stunning looks with our professional makeup range',
        subcategories: ['Women’s Perfumes', 'Men’s Perfumes', 'Unisex Fragrances', 'Body Mists']
    },
    hair: {
        title: 'Hair Care',
        subtitle: 'Beautiful Hair Starts Here',
        description: 'Achieve salon-quality results at home',
        subcategories: ['Shampoos', 'Conditioners', 'Hair Oils & Serums', 'Hair Masks & Treatments', 'Styling Products', 'Hair Tools']
    },
    
    
};


            const data = categoryData[category] || {
                title: category.charAt(0).toUpperCase() + category.slice(1),
                subtitle: 'Premium Beauty Products',
                description: 'Discover our amazing collection'
            };

            pageContent.innerHTML = `
                <div class="page-header">
                    <div class="container">
                        <h1 class="page-title">${data.title}</h1>
                        <p class="page-subtitle">${data.subtitle}</p>
                    </div>
                </div>
                <section class="section">
                    <div class="container">
                        <div class="section-header">
                            <h2 class="section-title">${data.title} Collection</h2>
                            <p class="section-subtitle">${data.description}</p>
                        </div>
                        <div class="product-grid">
                            ${generateProductCards(category)}
                        </div>
                    </div>
                </section>
            `;

            document.body.insertBefore(pageContent, document.querySelector('.footer'));
            currentPage = category;
        }

        function generateProductCards(category) {
            const products = [
                {name: 'Premium Serum', price: '$45', image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/321acb0b-f3f5-4169-b71c-e3c6c75ec5f6.png', alt: 'Luxury skincare serum in elegant glass bottle with gold cap and premium packaging'},
                {name: 'Hydrating Cream', price: '$32', image: 'https://placehold.co/280x250', alt: 'White jar of hydrating face cream with minimalist design and natural ingredients'},
                {name: 'Anti-Aging Elixir', price: '$78', image: 'https://placehold.co/280x250', alt: 'Dark amber bottle with dropper containing anti-aging facial oil with botanical extracts'},
                {name: 'Brightening Mask', price: '$25', image: 'https://placehold.co/280x250', alt: 'Sheet mask packaging with vitamin C brightening formula and citrus extract design'},
                {name: 'Eye Cream', price: '$55', image: 'https://placehold.co/280x250', alt: 'Small tube of eye cream with peptides and retinol for reducing fine lines and dark circles'},
                {name: 'Cleansing Oil', price: '$38', image: 'https://placehold.co/280x250', alt: 'Clear bottle of cleansing oil with pump dispenser for makeup removal and deep cleansing'}
            ];

            return products.map((product, index) => `
                <div class="product-card" data-product="${index + 11}">
                    <div class="product-badge">${category === 'new' ? 'New' : 'Popular'}</div>
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.alt}">
                        <div class="product-overlay">
                            <div class="product-actions">
                                <button class="action-btn" title="Quick View"><i class="fas fa-eye"></i></button>
                                <button class="action-btn" title="Add to Wishlist"><i class="fas fa-heart"></i></button>
                                <button class="action-btn" title="Add to Cart"><i class="fas fa-shopping-bag"></i></button>
                            </div>
                        </div>
                    </div>
                    <div class="product-name">${product.name}</div>
                    <div class="product-description">Premium Beauty Product</div>
                    <div class="product-rating">
                        <i class="fas fa-star star"></i>
                        <i class="fas fa-star star"></i>
                        <i class="fas fa-star star"></i>
                        <i class="fas fa-star star"></i>
                        <i class="far fa-star star"></i>
                    </div>
                    <div class="product-price">${product.price}</div>
                </div>
            `).join('');
        }

        
        document.addEventListener('DOMContentLoaded', function() {
          
            document.addEventListener('click', function(e) {
                if (e.target.dataset.page) {
                    e.preventDefault();
                    showPage(e.target.dataset.page);
                }
            });

            const mobileMenuToggle = document.getElementById('mobileMenuToggle');
            const navLinks = document.getElementById('navLinks');

            mobileMenuToggle.addEventListener('click', function() {
                navLinks.classList.toggle('active');
            });

        
            window.addEventListener('scroll', function() {
                const header = document.getElementById('header');
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });

            // Search functionality
            const searchIcon = document.getElementById('searchIcon');
            const searchOverlay = document.getElementById('searchOverlay');
            const searchClose = document.getElementById('searchClose');
            const searchInput = document.getElementById('searchInput');

            searchIcon.addEventListener('click', function() {
                searchOverlay.style.display = 'block';
                setTimeout(() => searchInput.focus(), 100);
            });

            searchClose.addEventListener('click', function() {
                searchOverlay.style.display = 'none';
            });

            searchOverlay.addEventListener('click', function(e) {
                if (e.target === searchOverlay) {
                    searchOverlay.style.display = 'none';
                }
            });

            searchInput.addEventListener('input', function() {
                const suggestions = [
                    'Home', 'Makeup', 'Face', 'Eyes', 'Lips', 'Nails', 'Tools & Brushes',
    'Skin Care', 'Cleansers', 'Toners', 'Moisturizers', 'Serums & Oils', 'Face Masks', 'Sunscreens',
    'Fragrances', 'Women’s Perfumes', 'Men’s Perfumes', 'Unisex Fragrances', 'Body Mists',
    'Hair', 'Shampoos', 'Conditioners', 'Hair Oils & Serums', 'Hair Masks & Treatments', 'Styling Products', 'Hair Tools'
                ];
                
                const query = this.value.toLowerCase();
                const filtered = suggestions.filter(item => 
                    item.toLowerCase().includes(query)
                );

                const suggestionsDiv = document.getElementById('searchSuggestions');
                suggestionsDiv.innerHTML = '';

                if (query && filtered.length > 0) {
                    suggestionsDiv.innerHTML = filtered.slice(0, 5).map(item => 
                        `<div style="padding: 10px; cursor: pointer; border-bottom: 1px solid #eee;" 
                              onmouseover="this.style.background='#f5f5f5'" 
                              onmouseout="this.style.background='white'">${item}</div>`
                    ).join('');
                }
            });

            // Cart functionality
            function updateCartCount() {
                document.getElementById('cartCount').textContent = cart.length;
            }

            // Add to cart
            document.addEventListener('click', function(e) {
                if (e.target.closest('.action-btn[title="Add to Cart"]')) {
                    const productCard = e.target.closest('.product-card');
                    const productId = productCard.dataset.product;
                    const productName = productCard.querySelector('.product-name').textContent;
                    const productPrice = productCard.querySelector('.product-price').textContent;
                    
                    cart.push({
                        id: productId,
                        name: productName,
                        price: productPrice
                    });
                    
                    updateCartCount();
                    showNotification(`${productName} added to cart!`);
                }
            });

            // Add to wishlist
            document.addEventListener('click', function(e) {
                if (e.target.closest('.action-btn[title="Add to Wishlist"]')) {
                    const productCard = e.target.closest('.product-card');
                    const productId = productCard.dataset.product;
                    const productName = productCard.querySelector('.product-name').textContent;
                    
                    if (!wishlist.find(item => item.id === productId)) {
                        wishlist.push({
                            id: productId,
                            name: productName
                        });
                        showNotification(`${productName} added to wishlist!`);
                        e.target.closest('.action-btn').style.color = 'red';
                    }
                }
            });

            // Product modal
            const modal = document.getElementById('productModal');
            const modalClose = document.getElementById('modalClose');

            document.addEventListener('click', function(e) {
                if (e.target.closest('.action-btn[title="Quick View"]')) {
                    const productCard = e.target.closest('.product-card');
                    const productName = productCard.querySelector('.product-name').textContent;
                    const productPrice = productCard.querySelector('.product-price').textContent;
                    const productDescription = productCard.querySelector('.product-description').textContent;
                    const productImage = productCard.querySelector('.product-image img').src;

                    document.getElementById('modalBody').innerHTML = `
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px; align-items: center;">
                            <div>
                                <img src="${productImage}" style="width: 100%; border-radius: 10px;">
                            </div>
                            <div>
                                <h3 style="margin-bottom: 15px; font-size: 1.5rem;">${productName}</h3>
                                <p style="color: #666; margin-bottom: 15px;">${productDescription}</p>
                                <div style="margin-bottom: 20px;">
                                    <span style="font-size: 1.5rem; font-weight: bold; color: var(--primary-color);">${productPrice}</span>
                                </div>
                                <div style="margin-bottom: 20px;">
                                    <div style="display: flex; gap: 5px; margin-bottom: 10px;">
                                        <i class="fas fa-star" style="color: #ffd700;"></i>
                                        <i class="fas fa-star" style="color: #ffd700;"></i>
                                        <i class="fas fa-star" style="color: #ffd700;"></i>
                                        <i class="fas fa-star" style="color: #ffd700;"></i>
                                        <i class="far fa-star" style="color: #ffd700;"></i>
                                        <span style="margin-left: 10px; color: #666;">(127 reviews)</span>
                                    </div>
                                </div>
                                <div style="margin-bottom: 20px;">
                                    <label style="display: block; margin-bottom: 5px; font-weight: 600;">Quantity:</label>
                                    <select style="padding: 8px; border: 1px solid #ddd; border-radius: 5px;">
                                        <option>1</option>
                                        <option>2</option>
                                        <option>3</option>
                                        <option>4</option>
                                        <option>5</option>
                                    </select>
                                </div>
                                <div style="display: flex; gap: 10px;">
                                    <button class="btn btn-primary" style="flex: 4;">Add to Cart</button>
                                    <button class="btn btn-primary" style="flex: 4;">Add to Wishlist</button>
                                </div>
                            </div>
                        </div>
                    `;

                    modal.style.display = 'block';
                }
            });

            modalClose.addEventListener('click', function() {
                modal.style.display = 'none';
            });

            window.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });

            // Newsletter form
            document.getElementById('newsletterForm').addEventListener('submit', function(e) {
                e.preventDefault();
                const email = this.querySelector('input[type="email"]').value;
                showNotification(`Thank you for subscribing with ${email}!`);
                this.reset();
            });

            // User account modal
            document.getElementById('userIcon').addEventListener('click', function() {
                showAccountModal();
            });

            // Wishlist modal
            document.getElementById('wishlistIcon').addEventListener('click', function() {
                showWishlistModal();
            });

            // Cart modal
            document.getElementById('cartIcon').addEventListener('click', function() {
                showCartModal();
            });

            // Scroll animations
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animated');
                    }
                });
            }, observerOptions);

            document.querySelectorAll('.animate-on-scroll').forEach(el => {
                observer.observe(el);
            });

            // Social media functionality
            document.querySelectorAll('.social-icon').forEach(icon => {
                icon.addEventListener('click', function() {
                    const platform = this.querySelector('i').className.split('-')[1];
                    showNotification(`Opening ${platform} page...`);
                });
            });

            // Handle browser back/forward
            window.addEventListener('popstate', function(e) {
                const page = e.state?.page || 'home';
                showPage(page);
            });
        });

        // Utility Functions
        function showNotification(message) {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: var(--primary-color);
                color: white;
                padding: 15px 25px;
                border-radius: 10px;
                box-shadow: var(--shadow);
                z-index: 10000;
                animation: slideInRight 0.3s ease;
            `;
            notification.textContent = message;
            document.body.appendChild(notification);

            setTimeout(() => {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }, 3000);
        }


// Add to wishlist

function showWishlistModal() {
    const wishlistModal = document.createElement('div');
    wishlistModal.className = 'modal';
    wishlistModal.style.display = 'block';

    const wishlistItems = wishlist.length > 0 ? 
        wishlist.map((item, index) => `
            <div class="wishlist-item" data-index="${index}" style="display: flex; justify-content: space-between; align-items: center; padding: 15px; border-bottom: 1px solid #eee;">
                <span>${item.name}</span>
                <button class="remove-wishlist" style="background: var(--secondary-color); color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">Remove</button>
            </div>
        `).join('') : 
        '<div style="text-align: center; padding: 40px; color: #666;">Your wishlist is empty</div>';

    wishlistModal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>My Wishlist (${wishlist.length})</h2>
                <span class="close">&times;</span>
            </div>
            <div class="modal-body">
                ${wishlistItems}
                ${wishlist.length > 0 ? '<button class="btn btn-primary" style="width: 100%; margin-top: 20px;">Move All to Cart</button>' : ''}
            </div>
        </div>
    `;

    document.body.appendChild(wishlistModal);
    wishlistModal.querySelector('.close').addEventListener('click', function() {
        wishlistModal.remove();
    });

    wishlistModal.addEventListener('click', function(e) {
        if (e.target === wishlistModal) {
            wishlistModal.remove();
        }
    });

    wishlistModal.querySelectorAll('.remove-wishlist').forEach(button => {
        button.addEventListener('click', function() {
            const index = this.closest('.wishlist-item').getAttribute('data-index');
            wishlist.splice(index, 1); 
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
            wishlistModal.remove(); 
            showWishlistModal();
        });
    });
}


// Add to cart
function showCartModal() {
    const cartModal = document.createElement('div');
    cartModal.className = 'modal';
    cartModal.style.display = 'block';
    cart.forEach(item => {
        if (!item.quantity || item.quantity < 1) {
            item.quantity = 1;
        }
    });
    const total = cart.reduce((sum, item) => sum + (parseFloat(item.price.replace('$', '')) * item.quantity), 0);
    const cartItems = cart.length > 0 ? 
        cart.map((item, index) => `
            <div class="cart-item" data-index="${index}" style="display: flex; justify-content: space-between; align-items: center; padding: 15px; border-bottom: 1px solid #eee;">
                <div>
                    <div style="font-weight: 600;">${item.name}</div>
                    <div style="color: var(--primary-color); font-weight: 600;">${item.price} x ${item.quantity}</div>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <input type="number" min="1" value="${item.quantity}" class="qty-input" data-index="${index}" style="width: 60px; padding: 5px;">
                    <button class="remove-item" style="background: var(--secondary-color); color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">Remove</button>
                </div>
            </div>
        `).join('') : 
        '<div style="text-align: center; padding: 40px; color: #666;">Your cart is empty</div>';

    cartModal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header" style="display:flex; justify-content:space-between; align-items:center;">
                <h2>Shopping Cart (${cart.length})</h2>
                <span class="close" style="cursor:pointer; font-size:24px;">&times;</span>
            </div>
            <div class="modal-body">
                ${cartItems}
                ${cart.length > 0 ? `
                    <div class="cart-footer" style="padding: 20px; text-align: center; border-top: 2px solid #eee; margin-top: 20px;">
                        <div class="cart-total" style="font-size: 1.2rem; font-weight: bold; margin-bottom: 15px;">Total: $${total.toFixed(2)}</div>
                        <button class="btn btn-primary" style="width: 100%; margin-bottom: 10px;" onclick="window.location.href='checkout.html'">Proceed to Checkout</button>
                        <button class="btn btn-primary" style="width: 100%;" onclick="window.location.href='index.html'">Continue Shopping</button>
                    </div>
                ` : ''}
            </div>
        </div>
    `;

    document.body.appendChild(cartModal);
    cartModal.querySelector('.close').addEventListener('click', function() {
        cartModal.remove();
    });

    cartModal.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            cartModal.remove();
        }
    });

    
    cartModal.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const index = this.closest('.cart-item').getAttribute('data-index');
            cart.splice(index, 1); 
            updateCartCount(); 
            cartModal.remove(); 
            showCartModal();
        });
    });

    cartModal.querySelectorAll('.qty-input').forEach(input => {
        input.addEventListener('change', function() {
            const index = this.dataset.index;
            const newQty = parseInt(this.value);
            if (newQty > 0) {
                cart[index].quantity = newQty;
            } else {
                cart[index].quantity = 1; 
            }
            cartModal.remove();
            showCartModal();
        });
    });
    updateCartCount();
}

function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cart.length;
    }
}

        // CSS for new animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    