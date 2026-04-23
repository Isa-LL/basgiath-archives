/* ============================================
   BASGIATH ARCHIVES — Shared JavaScript
   Fourth Wing Fan Site
   ============================================ */

// ── Mobile Navigation ──────────────────────────────────────────────
function openMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('mobile-menu-overlay');
    if (menu) menu.classList.remove('hidden-drawer');
    if (overlay) {
        overlay.classList.remove('hidden-drawer');
        overlay.style.pointerEvents = 'auto';
    }
}

function closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('mobile-menu-overlay');
    if (menu) menu.classList.add('hidden-drawer');
    if (overlay) {
        overlay.classList.add('hidden-drawer');
        overlay.style.pointerEvents = 'none';
    }
}

// Legacy support for pages using toggleMobileMenu()
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (!menu) return;
    const isOpen = !menu.classList.contains('hidden-drawer');
    isOpen ? closeMobileMenu() : openMobileMenu();
}

// ── Active Nav Link Highlighting ───────────────────────────────────
function highlightActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a[data-page]').forEach(link => {
        if (link.dataset.page === currentPage) {
            link.classList.add('text-[#e9c349]', 'border-l-2', 'border-[#e9c349]', 'pl-2');
        }
    });
}

// ── Scroll-based Header Shadow ─────────────────────────────────────
function initScrollHeader() {
    const header = document.querySelector('header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        header.style.boxShadow = window.scrollY > 10
            ? '0 4px 32px rgba(0,0,0,0.7)'
            : 'none';
    }, { passive: true });
}

// ── Fade-in on Scroll ──────────────────────────────────────────────
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ── Init on DOM Ready ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    highlightActiveNav();
    initScrollHeader();
    initScrollReveal();
});
