// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn && mobileMenu) {
  const menuIcon = mobileMenuBtn.querySelector('.menu-icon');
  const closeIcon = mobileMenuBtn.querySelector('.close-icon');
  let isMenuOpen = false;

  function setMenu(open) {
    isMenuOpen = open;
    mobileMenu.classList.toggle('hidden', !open);
    if (menuIcon) menuIcon.classList.toggle('hidden', open);
    if (closeIcon) closeIcon.classList.toggle('hidden', !open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileMenuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }

  mobileMenuBtn.addEventListener('click', () => setMenu(!isMenuOpen));

  // Close mobile menu when clicking on a link
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Header background on scroll
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (header) {
    header.style.backgroundColor = currentScroll > 50
      ? 'rgba(10, 10, 10, 0.97)'
      : 'rgba(10, 10, 10, 0.9)';
  }

  lastScroll = currentScroll;
}, { passive: true });

// Animate elements on scroll
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Apply animation to elements
document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll(
    '.feature-card, .workout-card, .step, .data-item, .preview-card'
  );
  
  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
    observer.observe(el);
  });
});

/* =========================================================
   A PARTIR DAQUI: apenas ADIÇÕES novas para o redesign premium.
   Nada acima desta linha foi alterado — toda a lógica original
   do Arno AI continua funcionando exatamente como antes.
   ========================================================= */

// Reveal genérico para as novas seções (.reveal), sem interferir
// no observer/animação já existente acima.
(function () {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('is-visible'), i * 60);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));
})();

// Contador animado para os números da seção de estatísticas
// (só anima valores numéricos como "100%" ou "+8"; textos como
// "IA" ou "24/7" apenas recebem o fade padrão acima).
(function () {
  const statValues = document.querySelectorAll('.stat-value');
  if (!statValues.length || !('IntersectionObserver' in window)) return;

  function animateCount(el) {
    const raw = el.textContent.trim();
    const match = raw.match(/^(\+?)(\d+)(%?)$/);
    if (!match) return; // não é um número simples: mantém o texto original

    const prefix = match[1];
    const target = parseInt(match[2], 10);
    const suffix = match[3];
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = `${prefix}${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = raw;
      }
    }
    requestAnimationFrame(step);
  }

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  statValues.forEach(el => countObserver.observe(el));
})();

// Alternância entre as abas "App Mobile" e "Versão PC" na seção de prints
(function () {
  const tabs = document.querySelectorAll('.view-tab');
  const panels = document.querySelectorAll('.view-panel');
  if (!tabs.length || !panels.length) return;

  tabs.forEach(tab => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(tab.classList.contains('is-active')));
    tab.addEventListener('click', () => {
      const view = tab.dataset.view;

      tabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach(panel => {
        panel.classList.toggle('hidden', panel.dataset.panel !== view);
      });
    });
  });
})();
(function () {
  // Reaproveita o botão da página ou cria um (home/contato não tinham botão)
  let backToTop = document.getElementById('backToTop') || document.querySelector('.back-to-top');
  if (!backToTop) {
    backToTop = document.createElement('button');
    backToTop.id = 'backToTop';
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('aria-label', 'Voltar ao topo');
    backToTop.textContent = '↑';
    document.body.appendChild(backToTop);
  }

  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('is-visible', window.scrollY > 600);
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


// Destaca no menu o link da seção que está visível na tela
(function () {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  if (!navLinks.length || !('IntersectionObserver' in window)) return;

  const sections = Array.from(navLinks)
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if (!sections.length) return;

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = `#${entry.target.id}`;
      navLinks.forEach(link => {
        link.classList.toggle('is-active', link.getAttribute('href') === id);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(section => navObserver.observe(section));
})();

