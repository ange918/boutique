/**
 * Boutique Glam - JavaScript
 * Fonctionnalités: panier côté client, commandes par email, interface responsive
 * 
 * CONFIGURATION IMPORTANTE:
 * Modifiez l'adresse email admin ci-dessous pour recevoir les commandes
 * Remplacez 'admin@example.com' par votre vraie adresse email
 */

// Configuration - IMPORTANT: Remplacez par votre adresse email réelle
const ADMIN_EMAIL = 'admin@example.com';

// État global de l'application
const state = {
    cart: [],
    products: [
        // Perruques
        {
            id: 1,
            name: "Perruque Blonde Naturelle",
            price: 89.99,
            category: "perruques",
            image: "attached_assets/stock_images/women_wigs_hair_natu_e7902c49.jpg"
        },
        {
            id: 2,
            name: "Perruque Bouclée Châtain",
            price: 95.99,
            category: "perruques",
            image: "attached_assets/stock_images/women_wigs_hair_natu_ee7d4ec9.jpg"
        },
        {
            id: 3,
            name: "Perruque Lisse Noire",
            price: 79.99,
            category: "perruques",
            image: "attached_assets/stock_images/women_wigs_hair_natu_52f3aaa1.jpg"
        },
        // Sacs
        {
            id: 4,
            name: "Sac à Main Cuir Rose",
            price: 149.99,
            category: "sacs",
            image: "attached_assets/stock_images/women_handbags_purse_4ebcf706.jpg"
        },
        {
            id: 5,
            name: "Pochette Soirée Beige",
            price: 69.99,
            category: "sacs",
            image: "attached_assets/stock_images/women_handbags_purse_0d1d9e19.jpg"
        },
        {
            id: 6,
            name: "Sac Bandoulière Élégant",
            price: 119.99,
            category: "sacs",
            image: "attached_assets/stock_images/women_handbags_purse_468347f3.jpg"
        },
        // Vêtements
        {
            id: 7,
            name: "Robe Fluide Femme",
            price: 59.99,
            category: "vetements",
            image: "attached_assets/stock_images/women_clothing_fashi_0a8a0768.jpg"
        },
        {
            id: 8,
            name: "Ensemble Enfant Rose",
            price: 39.99,
            category: "vetements",
            image: "attached_assets/stock_images/women_clothing_fashi_7822d4b4.jpg"
        },
        {
            id: 9,
            name: "Blouse Femme Chic",
            price: 45.99,
            category: "vetements",
            image: "attached_assets/stock_images/women_clothing_fashi_8af03b28.jpg"
        }
    ],
    currentFilter: 'all'
};

/**
 * Initialisation de l'application
 */
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * Fonction principale d'initialisation
 */
function initializeApp() {
    setupEventListeners();
    
    // Charger le panier depuis le localStorage en premier
    loadCartFromStorage();
    
    // Déterminer quelle catégorie afficher selon la page
    if (window.CURRENT_CATEGORY) {
        state.currentFilter = window.CURRENT_CATEGORY;
    }
    
    renderProducts();
    updateCartDisplay();
    updateProductCount();
}

/**
 * Configuration des écouteurs d'événements
 */
function setupEventListeners() {
    // Menu mobile
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    
    if (mobileMenuToggle && mobileNav) {
        mobileMenuToggle.addEventListener('click', () => {
            const isOpen = mobileNav.classList.contains('show');
            mobileNav.classList.toggle('show');
            mobileMenuToggle.setAttribute('aria-expanded', !isOpen);
        });
    }

    // Panier
    const cartToggle = document.querySelector('.cart-toggle');
    const cartSidebar = document.querySelector('.cart-sidebar');
    const cartClose = document.querySelector('.cart-close');

    if (cartToggle && cartSidebar) {
        cartToggle.addEventListener('click', () => {
            const isOpen = cartSidebar.classList.contains('open');
            cartSidebar.classList.toggle('open');
            cartToggle.setAttribute('aria-expanded', !isOpen);
        });
    }

    if (cartClose && cartSidebar) {
        cartClose.addEventListener('click', () => {
            cartSidebar.classList.remove('open');
            cartToggle.setAttribute('aria-expanded', 'false');
        });
    }

    // Fermer le panier en cliquant à l'extérieur
    document.addEventListener('click', (e) => {
        if (cartSidebar && cartSidebar.classList.contains('open')) {
            if (!cartSidebar.contains(e.target) && !cartToggle.contains(e.target)) {
                cartSidebar.classList.remove('open');
                cartToggle.setAttribute('aria-expanded', 'false');
            }
        }
    });

    // Bouton checkout
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', openOrderModal);
    }

    // Modal de commande
    const orderModal = document.getElementById('orderModal');
    const modalClose = orderModal?.querySelector('.modal-close');
    const orderForm = document.getElementById('orderForm');

    if (modalClose && orderModal) {
        modalClose.addEventListener('click', () => {
            orderModal.classList.remove('show');
        });
    }

    if (orderModal) {
        orderModal.addEventListener('click', (e) => {
            if (e.target === orderModal) {
                orderModal.classList.remove('show');
            }
        });
    }

    if (orderForm) {
        orderForm.addEventListener('submit', handleOrderSubmit);
    }

    // Boutons de catégories
    const categoryButtons = document.querySelectorAll('.shop-now-btn');
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.target.dataset.category;
            filterProducts(category);
        });
    });

    // Newsletter
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }

    // Navigation fluide
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', handleSmoothScroll);
    });
}

/**
 * Gestion du panier - Ajouter un produit
 */
function addToCart(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = state.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        state.cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    updateCartDisplay();
    saveCartToStorage();
    animateCartIcon();
    
    // Notification visuelle (optionnelle)
    showNotification(`${product.name} ajouté au panier`);
}

/**
 * Modifier la quantité d'un produit dans le panier
 */
function updateCartQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const item = state.cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        updateCartDisplay();
        saveCartToStorage();
    }
}

/**
 * Supprimer un produit du panier
 */
function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.id !== productId);
    updateCartDisplay();
    saveCartToStorage();
}

/**
 * Mettre à jour l'affichage du panier
 */
function updateCartDisplay() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.querySelector('.cart-items');
    const totalAmount = document.querySelector('.total-amount');

    // Compter le nombre total d'articles
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }

    // Calculer le total
    const total = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (totalAmount) {
        totalAmount.textContent = `${total.toFixed(2)} €`;
    }

    // Afficher les articles du panier
    if (cartItems) {
        if (state.cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Votre panier est vide</p>';
        } else {
            cartItems.innerHTML = state.cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">${item.price.toFixed(2)} €</div>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Supprimer</button>
                </div>
            `).join('');
        }
    }
}

/**
 * Afficher les produits
 */
function renderProducts() {
    const productsGrid = document.querySelector('.products-grid');
    if (!productsGrid) return;

    const filteredProducts = state.currentFilter === 'all' 
        ? state.products 
        : state.products.filter(product => product.category === state.currentFilter);

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">${product.price.toFixed(2)} €</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Ajouter au panier
                </button>
            </div>
        </div>
    `).join('');
}

/**
 * Filtrer les produits par catégorie
 */
function filterProducts(category) {
    state.currentFilter = category;
    renderProducts();
    updateProductCount();
    
    // Faire défiler vers la section des produits
    const productsSection = document.querySelector('.featured-products, .category-products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

/**
 * Mettre à jour le compteur de produits
 */
function updateProductCount() {
    const productCountEl = document.getElementById('product-count');
    if (productCountEl) {
        const filteredProducts = state.currentFilter === 'all' 
            ? state.products 
            : state.products.filter(product => product.category === state.currentFilter);
        productCountEl.textContent = filteredProducts.length;
    }
}

/**
 * Ouvrir la modal de commande
 */
function openOrderModal() {
    if (state.cart.length === 0) {
        showNotification('Votre panier est vide');
        return;
    }

    const modal = document.getElementById('orderModal');
    const orderItems = modal.querySelector('.order-items');
    const finalTotal = modal.querySelector('.final-total');

    // Afficher les articles de la commande
    if (orderItems) {
        orderItems.innerHTML = state.cart.map(item => `
            <div class="order-item">
                <span>${item.name} (x${item.quantity})</span>
                <span>${(item.price * item.quantity).toFixed(2)} €</span>
            </div>
        `).join('');
    }

    // Afficher le total final
    const total = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (finalTotal) {
        finalTotal.textContent = `${total.toFixed(2)} €`;
    }

    modal.classList.add('show');
}

/**
 * Traiter la soumission de commande
 */
function handleOrderSubmit(e) {
    e.preventDefault();

    const customerName = document.getElementById('customerName').value.trim();
    const customerEmail = document.getElementById('customerEmail').value.trim();

    if (!customerName || !customerEmail) {
        showNotification('Veuillez remplir tous les champs obligatoires');
        return;
    }

    // Générer le contenu de l'email
    const orderContent = generateOrderEmail(customerName, customerEmail);
    
    // Créer le lien mailto
    const mailtoLink = `mailto:${ADMIN_EMAIL}?subject=${encodeURIComponent('Nouvelle commande - Boutique Glam')}&body=${encodeURIComponent(orderContent)}`;
    
    // Ouvrir le client de messagerie
    window.location.href = mailtoLink;

    // Fermer la modal et vider le panier
    document.getElementById('orderModal').classList.remove('show');
    state.cart = [];
    updateCartDisplay();
    saveCartToStorage();

    // Afficher un message de confirmation
    setTimeout(() => {
        showNotification('Nous vous contacterons par email pour le paiement', 'success', 5000);
    }, 500);
}

/**
 * Générer le contenu de l'email de commande
 */
function generateOrderEmail(customerName, customerEmail) {
    const total = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    let emailContent = `Bonjour,\n\n`;
    emailContent += `Nouvelle commande reçue de ${customerName} (${customerEmail})\n\n`;
    emailContent += `DÉTAILS DE LA COMMANDE:\n`;
    emailContent += `========================\n\n`;
    
    state.cart.forEach(item => {
        emailContent += `• ${item.name}\n`;
        emailContent += `  Quantité: ${item.quantity}\n`;
        emailContent += `  Prix unitaire: ${item.price.toFixed(2)} €\n`;
        emailContent += `  Sous-total: ${(item.price * item.quantity).toFixed(2)} €\n\n`;
    });
    
    emailContent += `------------------------\n`;
    emailContent += `TOTAL: ${total.toFixed(2)} €\n\n`;
    emailContent += `INFORMATIONS CLIENT:\n`;
    emailContent += `Nom: ${customerName}\n`;
    emailContent += `Email: ${customerEmail}\n\n`;
    emailContent += `Merci de contacter le client pour organiser le paiement.\n\n`;
    emailContent += `Boutique Glam`;
    
    return emailContent;
}

/**
 * Gérer la soumission de la newsletter
 */
function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const emailInput = document.getElementById('newsletter-email');
    const email = emailInput.value.trim();
    
    if (!email) {
        showNotification('Veuillez entrer une adresse email valide');
        return;
    }
    
    // Simulation d'inscription
    showNotification('Merci pour votre inscription à notre newsletter !', 'success');
    emailInput.value = '';
}

/**
 * Navigation fluide
 */
function handleSmoothScroll(e) {
    e.preventDefault();
    
    const targetId = e.target.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

/**
 * Sauvegarder le panier dans le localStorage
 */
function saveCartToStorage() {
    try {
        localStorage.setItem('boutiqueGlamCart', JSON.stringify(state.cart));
    } catch (error) {
        console.warn('Impossible de sauvegarder le panier:', error);
    }
}

/**
 * Charger le panier depuis le localStorage
 */
function loadCartFromStorage() {
    try {
        const savedCart = localStorage.getItem('boutiqueGlamCart');
        if (savedCart) {
            state.cart = JSON.parse(savedCart);
            updateCartDisplay();
        }
    } catch (error) {
        console.warn('Impossible de charger le panier sauvegardé:', error);
    }
}

/**
 * Animation de l'icône du panier
 */
function animateCartIcon() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.classList.add('animate');
        setTimeout(() => {
            cartCount.classList.remove('animate');
        }, 300);
    }
}

/**
 * Afficher une notification
 */
function showNotification(message, type = 'info', duration = 3000) {
    // Supprimer les notifications existantes
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Créer la nouvelle notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Styles inline pour la notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '500',
        zIndex: '1000',
        maxWidth: '300px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease-in-out',
        backgroundColor: type === 'success' ? '#4CAF50' : 
                        type === 'error' ? '#f44336' : '#2196F3'
    });

    document.body.appendChild(notification);

    // Animation d'entrée
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);

    // Animation de sortie et suppression
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, duration);
}

/**
 * Utilitaires pour l'accessibilité
 */

// Gérer les touches du clavier pour l'accessibilité
document.addEventListener('keydown', function(e) {
    // Échapper pour fermer les modals/sidebars
    if (e.key === 'Escape') {
        const cartSidebar = document.querySelector('.cart-sidebar');
        const orderModal = document.getElementById('orderModal');
        const mobileNav = document.querySelector('.mobile-nav');

        if (cartSidebar && cartSidebar.classList.contains('open')) {
            cartSidebar.classList.remove('open');
            document.querySelector('.cart-toggle').setAttribute('aria-expanded', 'false');
        }

        if (orderModal && orderModal.classList.contains('show')) {
            orderModal.classList.remove('show');
        }

        if (mobileNav && mobileNav.classList.contains('show')) {
            mobileNav.classList.remove('show');
            document.querySelector('.mobile-menu-toggle').setAttribute('aria-expanded', 'false');
        }
    }
});

/**
 * Optimisations performance
 */

// Debounce pour les recherches (si ajoutées plus tard)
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

// Throttle pour les événements scroll (si nécessaire)
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Gestion des erreurs globales
 */
window.addEventListener('error', function(e) {
    console.error('Erreur JavaScript:', e.error);
    showNotification('Une erreur s\'est produite. Veuillez rafraîchir la page.', 'error');
});

// Exposer certaines fonctions globalement pour les boutons onclick
window.addToCart = addToCart;
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;

console.log('Boutique Glam - JavaScript initialisé avec succès ✨');
console.log('Email admin configuré:', ADMIN_EMAIL);