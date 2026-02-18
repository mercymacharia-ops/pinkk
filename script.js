// ===== MODAL FUNCTIONS =====
function openBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.classList.add('show');
        modal.style.display = 'flex';
    }
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.classList.remove('show');
        modal.style.display = 'none';
    }
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('bookingModal');
    if (modal && event.target === modal) {
        closeBookingModal();
    }
}

// ===== BOOKING & CONTACT FORM SUBMISSIONS =====
function submitBooking(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const name = formData.get('name') || event.target.querySelector('input[placeholder="Your Name"]').value;
    const email = formData.get('email') || event.target.querySelector('input[placeholder="Your Email"]').value;
    const phone = formData.get('phone') || event.target.querySelector('input[placeholder="Your Phone Number"]').value;
    const service = event.target.querySelector('select').value;
    const message = event.target.querySelector('textarea') ? event.target.querySelector('textarea').value : '';

    // Create WhatsApp message
    const whatsappMessage = `Hello, I would like to book a consultation.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\n${message ? 'Details: ' + message : ''}`;
    
    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/254754992604?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
    
    // Optionally close modal
    closeBookingModal();
    
    // Show success message
    alert('Your booking request has been sent via WhatsApp. Please wait for our response.');
}

function submitContactForm(event) {
    event.preventDefault();
    
    const name = event.target.querySelector('#name').value;
    const email = event.target.querySelector('#email').value;
    const phone = event.target.querySelector('#phone').value;
    const service = event.target.querySelector('#service').value;
    const message = event.target.querySelector('#message').value;

    // Create WhatsApp message
    const whatsappMessage = `Hello, I am submitting a consultation request.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nService needed: ${service}\n\n${message ? 'Message: ' + message : 'No additional message'}`;
    
    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/254754992604?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
    
    // Show success message
    alert('Your message has been sent! Check your WhatsApp for our response.');
    
    // Reset form
    event.target.reset();
}

// ===== FAQ ACCORDION FUNCTIONS =====
function toggleFAQ(element) {
    const faqItem = element.closest('.faq-item');
    
    if (!faqItem) return;
    
    // Close all other FAQ items
    const allFaqItems = document.querySelectorAll('.faq-item');
    allFaqItems.forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('open');
        }
    });
    
    // Toggle current FAQ item
    faqItem.classList.toggle('open');
}

// Close FAQ when clicking outside
document.addEventListener('click', function(event) {
    if (!event.target.closest('.faq-item')) {
        // Don't close all, just keep current behavior
    }
});

// ===== SCROLL FUNCTION =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===== PAGE LOAD INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all FAQ items
    setupFaqItems();
    
    // Add smooth scrolling for anchor links
    setupAnchorLinks();
    
    // Set up any other page interactions
    setupPageInteractions();
});

function setupFaqItems() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', function() {
                toggleFAQ(this);
            });
        }
    });
}

function setupAnchorLinks() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

function setupPageInteractions() {
    // Add any additional page interactions here
    
    // Example: Log page view
    console.log('Pink Sanctuary page loaded: ' + document.title);
}

// ===== UTILITY FUNCTIONS =====

// Format phone number for WhatsApp
function formatPhoneNumber(phone) {
    // Remove any non-numeric characters
    const cleaned = phone.replace(/\D/g, '');
    
    // If it starts with 0, replace with 254
    if (cleaned.startsWith('0')) {
        return '254' + cleaned.substring(1);
    }
    
    // If it doesn't have country code, add it
    if (!cleaned.startsWith('254')) {
        return '254' + cleaned;
    }
    
    return cleaned;
}

// Email validation
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Phone validation
function validatePhone(phone) {
    const regex = /^[0-9\s\-\+\(\)]{10,20}$/;
    return regex.test(phone);
}

// ===== SMOOTH SCROLL FOR NAVIGATION =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Don't prevent default for modal or other special anchors
        if (href === '#' || href === '' || href.startsWith('#!')) {
            return;
        }
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== FORM VALIDATION =====
function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#dc3545';
            isValid = false;
        } else {
            input.style.borderColor = '';
        }
    });
    
    return isValid;
}

// ===== RESPONSIVE MENU (IF NEEDED) =====
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

// ===== KEYBOARD EVENT HANDLING =====
document.addEventListener('keydown', function(event) {
    // Close modal with Escape key
    if (event.key === 'Escape') {
        const modal = document.getElementById('bookingModal');
        if (modal && modal.classList.contains('show')) {
            closeBookingModal();
        }
    }
});

// ===== PAGE ANALYTICS (OPTIONAL) =====
function trackPageView(pageName) {
    console.log('Page visit: ' + pageName);
    // You can integrate with Google Analytics or other tracking here
}

// Track initial page view
trackPageView(document.title);

// ===== HELPER FUNCTIONS =====

// Copy to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copied to clipboard!');
    }).catch(() => {
        alert('Failed to copy. Please try again.');
    });
}

// Format currency (KSH)
function formatCurrency(amount) {
    return 'Ksh ' + amount.toLocaleString('en-KE');
}

// Check if mobile device
function isMobile() {
    return window.innerWidth <= 768;
}

// ===== PERFORMANCE OPTIMIZATIONS =====

// Lazy load images if needed
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== DARK MODE TOGGLE (OPTIONAL) =====
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Check for saved dark mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// ===== EXPORT FUNCTIONS =====
// These functions are available globally for use in HTML onclick handlers

window.openBookingModal = openBookingModal;
window.closeBookingModal = closeBookingModal;
window.submitBooking = submitBooking;
window.submitContactForm = submitContactForm;
window.toggleFAQ = toggleFAQ;
window.scrollToSection = scrollToSection;
window.toggleMobileMenu = toggleMobileMenu;
