// StyleHub - JavaScript Functionality

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Shopping Cart Functionality
let cartItems = [];
let cartCount = 0;

// Update cart badge
function updateCartBadge() {
    const cartBadge = document.querySelector('.cart-badge');
    if (cartBadge) {
        cartBadge.textContent = cartCount;
    }
}

// Add to Cart buttons
const addToCartButtons = document.querySelectorAll('.btn-primary:not([type="submit"])');
addToCartButtons.forEach(button => {
    if (button.textContent.trim() === 'ADD TO CART' || button.textContent.trim() === 'Add to Cart') {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            cartCount++;
            updateCartBadge();
            
            // Visual feedback
            const originalText = button.textContent;
            button.textContent = 'ADDED!';
            button.style.backgroundColor = '#4CAF50';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.style.backgroundColor = '';
            }, 1500);
        });
    }
});

// Wishlist functionality
const wishlistButtons = document.querySelectorAll('.wishlist-btn');
wishlistButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const svg = button.querySelector('svg');
        
        if (svg.style.fill === 'currentColor' || svg.style.fill === '') {
            svg.style.fill = '#F44336';
            svg.style.stroke = '#F44336';
        } else {
            svg.style.fill = '';
            svg.style.stroke = '';
        }
    });
});

// Newsletter Form Submission
const newsletterForms = document.querySelectorAll('.newsletter-form, .footer-newsletter-form');
newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        
        if (email) {
            alert(`Thank you for subscribing! We've sent a confirmation email to ${email}`);
            form.reset();
        }
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Quick View Modal (placeholder - would need full implementation)
const quickViewButtons = document.querySelectorAll('.quick-view-btn');
quickViewButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Quick View feature - Product details would appear in a modal here');
    });
});

// Search functionality (placeholder)
const searchButtons = document.querySelectorAll('.icon-btn[aria-label="Search"]');
searchButtons.forEach(button => {
    button.addEventListener('click', () => {
        const searchTerm = prompt('Enter search term:');
        if (searchTerm) {
            window.location.href = `products.html?search=${encodeURIComponent(searchTerm)}`;
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.collection-card, .product-card, .feature-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu && navMenu.classList.contains('active')) {
        if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    }
});

// Color dot selection
const colorDots = document.querySelectorAll('.color-dot');
colorDots.forEach(dot => {
    dot.addEventListener('click', function() {
        // Remove active class from siblings
        this.parentElement.querySelectorAll('.color-dot').forEach(d => {
            d.style.borderColor = '#E0E0E0';
            d.style.borderWidth = '2px';
        });
        
        // Add active state to clicked dot
        this.style.borderColor = '#000';
        this.style.borderWidth = '3px';
    });
});

// Form validation helper
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Add to console for debugging
console.log('StyleHub JS loaded successfully');
console.log(`Cart items: ${cartCount}`);

