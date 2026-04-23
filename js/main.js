/* ============================================
   BASGIATH ARCHIVES — Shared JavaScript
   Fourth Wing Fan Site
   ============================================ */

// ── Mobile Navigation ──────────────────────────────────────────────
function openMobileMenu() {
    const menu    = document.getElementById('mobile-menu');
    const overlay = document.getElementById('mobile-menu-overlay');

    if (overlay) {
        overlay.style.display = 'block';
        // Small delay so display:block renders before transition kicks in
        requestAnimationFrame(() => {
            overlay.classList.remove('hidden-drawer');
        });
    }
    if (menu) {
        menu.style.transform    = 'translateX(0)';
        menu.style.opacity      = '1';
        menu.style.pointerEvents = 'auto';
        menu.classList.remove('hidden-drawer');
    }
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    const menu    = document.getElementById('mobile-menu');
    const overlay = document.getElementById('mobile-menu-overlay');

    if (menu) {
        menu.style.transform    = 'translateX(100%)';
        menu.style.opacity      = '0';
        menu.style.pointerEvents = 'none';
        menu.classList.add('hidden-drawer');
    }
    if (overlay) {
        overlay.classList.add('hidden-drawer');
        // Hide after transition ends
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 320);
    }
    document.body.style.overflow = '';
}

// Legacy support
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (!menu) return;
    const isHidden = menu.classList.contains('hidden-drawer') ||
                     menu.style.transform === 'translateX(100%)';
    isHidden ? openMobileMenu() : closeMobileMenu();
}

// ── Active Nav Link Highlighting ───────────────────────────────────
function highlightActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a[data-page]').forEach(link => {
        if (link.dataset.page === currentPage) {
            link.classList.add('text-[#e9c349]');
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
