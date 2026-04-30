/**
 * ============================================================
 * Clínica de Puertas de Carros J & G — Main JavaScript
 * ============================================================
 * 
 * Responsabilidades:
 * 1. Navbar scroll effect (sticky + background)
 * 2. Mobile menu toggle
 * 3. Smooth scroll for anchor links
 * 4. Scroll reveal animations (IntersectionObserver)
 * 5. Current year in footer
 * 
 * Tamaño estimado: ~2KB minificado
 * Sin dependencias externas
 * ============================================================
 */

/* ──────────────────────────────────────────────
   CONFIGURACIÓN
   Edita estos valores para personalizar el sitio
   ────────────────────────────────────────────── */
const CONFIG = {
  // Número de WhatsApp (formato internacional sin +)
  whatsappNumber: '593990436962',
  // Mensaje predeterminado de WhatsApp
  whatsappMessage: 'Hola, me interesa sus servicios de reparación de puertas y elevavidrios. ¿Podrían darme más información?',
  // Redes sociales
  instagramUrl: 'https://www.instagram.com/clinicadepuertasjyg/',
  tiktokUrl: 'https://www.tiktok.com/@clinicadepuertasjyg',
  facebookUrl: 'https://www.facebook.com/georgina.viteri/',
};

/* ──────────────────────────────────────────────
   INICIALIZACIÓN
   ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initScrollReveal();
  initWhatsAppLinks();
  initSocialLinks();
  setCurrentYear();
});

/* ──────────────────────────────────────────────
   1. NAVBAR SCROLL EFFECT
   ────────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  // Ejecutar al cargar por si ya hay scroll
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
}

/* ──────────────────────────────────────────────
   2. MOBILE MENU
   ────────────────────────────────────────────── */
function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('nav-menu');
  const overlay = document.getElementById('menu-overlay');
  if (!toggle || !menu) return;

  const closeMenu = () => {
    toggle.classList.remove('active');
    menu.classList.remove('open');
    overlay?.classList.remove('active');
    document.body.classList.remove('menu-open');
  };

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      toggle.classList.add('active');
      menu.classList.add('open');
      overlay?.classList.add('active');
      document.body.classList.add('menu-open');
    }
  });

  // Cerrar al click en overlay
  overlay?.addEventListener('click', closeMenu);

  // Cerrar al click en un link del menú
  menu.querySelectorAll('.navbar__link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* ──────────────────────────────────────────────
   3. SMOOTH SCROLL
   ────────────────────────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ──────────────────────────────────────────────
   4. SCROLL REVEAL (IntersectionObserver)
   ────────────────────────────────────────────── */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Dejar de observar una vez revelado
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    }
  );

  elements.forEach(el => observer.observe(el));
}

/* ──────────────────────────────────────────────
   5. WHATSAPP LINKS
   ────────────────────────────────────────────── */
function initWhatsAppLinks() {
  const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;

  document.querySelectorAll('[data-whatsapp]').forEach(el => {
    el.setAttribute('href', waUrl);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });
}

/* ──────────────────────────────────────────────
   6. SOCIAL LINKS
   ────────────────────────────────────────────── */
function initSocialLinks() {
  document.querySelectorAll('[data-social="instagram"]').forEach(el => {
    el.setAttribute('href', CONFIG.instagramUrl);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  document.querySelectorAll('[data-social="tiktok"]').forEach(el => {
    el.setAttribute('href', CONFIG.tiktokUrl);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  document.querySelectorAll('[data-social="facebook"]').forEach(el => {
    el.setAttribute('href', CONFIG.facebookUrl);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });
}

/* ──────────────────────────────────────────────
   7. AÑO ACTUAL EN FOOTER
   ────────────────────────────────────────────── */
function setCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}


/**
 * Handles the contact form submission by redirecting to WhatsApp
 * with the form data as a pre-filled message.
 */
function handleContactForm(e) {
  e.preventDefault();
  const name = document.getElementById('contact-name').value.trim();
  const phone = document.getElementById('contact-phone-input').value.trim();
  const message = document.getElementById('contact-message').value.trim();

  const waMessage = `Hola, soy *${name}*.\n📱 Mi teléfono: ${phone}\n\n📝 ${message}`;
  const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(waMessage)}`;

  window.open(waUrl, '_blank');
  return false;
}