/* ============================================
   CoopInvest AI - Main JavaScript
   ============================================ */

// ============================================
// DARK MODE TOGGLE
// ============================================

const darkModeToggle = document.getElementById('darkModeToggle');
const htmlElement = document.documentElement;

// Check for saved dark mode preference or default to light mode
function initDarkMode() {
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'enabled') {
        document.body.classList.add('dark-mode');
        htmlElement.classList.add('dark-mode');
        if (darkModeToggle) darkModeToggle.textContent = '☀️';
    }
}

// Toggle dark mode
if (darkModeToggle) {
    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        htmlElement.classList.toggle('dark-mode');

        const isDarkMode = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDarkMode ? 'enabled' : 'disabled');
        darkModeToggle.textContent = isDarkMode ? '☀️' : '🌙';
    });
}

// ============================================
// LANGUAGE SWITCHER (I18N)
// ============================================

const langSelector = document.getElementById('langSelector');
const translations = {
    'en': {},
    'ar': {},
    'fr': {},
    'es': {}
};

function switchLanguage(lang) {
    const elements = document.querySelectorAll('[data-' + lang + ']');
    elements.forEach(el => {
        const text = el.getAttribute('data-' + lang);
        el.textContent = text;
    });
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

if (langSelector) {
    langSelector.addEventListener('change', function() {
        switchLanguage(this.value);
    });

    // Load saved language
    const savedLang = localStorage.getItem('language') || 'en';
    langSelector.value = savedLang;
    switchLanguage(savedLang);
}

// ============================================
// SMOOTH SCROLL NAVIGATION
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ============================================
// NAVIGATION LINKS
// ============================================

function goToPage(page) {
    const pages = {
        'dashboard': 'dashboard.html',
        'marketplace': 'marketplace.html',
        'cooperative': 'cooperative.html',
        'rose': 'cooperative.html?id=rose',
        'dates': 'cooperative.html?id=dates',
        'herbs': 'cooperative.html?id=herbs'
    };

    if (pages[page]) {
        window.location.href = pages[page];
    }
}

// ============================================
// ANIMATIONS ON SCROLL (AOS)
// ============================================

if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: false,
        mirror: false,
        offset: 100
    });
}

// ============================================
// MODAL/POPUP FUNCTIONALITY
// ============================================

let currentModal = null;

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        currentModal = modal;
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    if (currentModal) {
        currentModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        currentModal = null;
    }
}

// Close modal on escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// ============================================
// FORM HANDLERS
// ============================================

function handleFormSubmit(formId, callback) {
    const form = document.getElementById(formId);
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Collect form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);

            // Basic validation
            if (validateForm(data)) {
                console.log('Form submitted:', data);

                // Show success message
                showNotification('Form submitted successfully!', 'success');

                // Call optional callback
                if (typeof callback === 'function') {
                    callback(data);
                }

                // Reset form
                form.reset();
            } else {
                showNotification('Please fill in all required fields', 'error');
            }
        });
    }
}

function validateForm(data) {
    for (let key in data) {
        if (data[key].trim() === '') {
            return false;
        }
    }
    return true;
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 8px;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
        color: white;
        z-index: 1000;
        animation: slideIn 0.3s ease-in-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// LOAD MORE FUNCTIONALITY
// ============================================

function loadMore(button, sectionId) {
    button.textContent = 'Loading...';
    button.disabled = true;

    setTimeout(() => {
        showNotification('Loaded more items!', 'success');
        button.textContent = 'Load More';
        button.disabled = false;
    }, 1000);
}

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollToTopBtn');
    if (!scrollBtn) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// INITIALIZE ALL
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initDarkMode();
    initScrollToTop();
});

// Add animation styles to document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('CoopInvest AI initialized');