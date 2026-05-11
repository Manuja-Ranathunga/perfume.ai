/* ==========================================
   AURA PARFUMS — JavaScript Interactions
   ========================================== */

'use strict';

// ============================================================
// 1. CUSTOM CURSOR
// ============================================================
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// ============================================================
// 2. NAVBAR — Scroll glass effect + hamburger
// ============================================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close mobile nav on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ============================================================
// 3. SCROLL REVEAL — IntersectionObserver
// ============================================================
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ============================================================
// 4. HERO PARALLAX
// ============================================================
const heroImg = document.getElementById('heroImg');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  if (heroImg && scrolled < window.innerHeight) {
    heroImg.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
});

// ============================================================
// 5. ANIMATED NUMBER COUNTERS (Stats Bar)
// ============================================================
const statNumbers = document.querySelectorAll('.stat-number');
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      let current = 0;
      const duration = 1600;
      const increment = target / (duration / 16);
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          el.textContent = target;
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(current);
        }
      }, 16);
      countObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(n => countObserver.observe(n));

// ============================================================
// 6. CART SYSTEM
// ============================================================
const cartBtn = document.getElementById('cartBtn');
const cartClose = document.getElementById('cartClose');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartCountEl = document.getElementById('cartCount');
const cartItemsEl = document.getElementById('cartItems');
const cartFooterEl = document.getElementById('cartFooter');
const cartTotalEl = document.getElementById('cartTotal');

let cart = [];

function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function renderCart() {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartCountEl.textContent = cart.length;

  if (cart.length > 0) {
    cartCountEl.classList.add('has-items');
    cartFooterEl.style.display = 'block';
    cartTotalEl.textContent = '$' + total;
    cartItemsEl.innerHTML = cart.map((item, i) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>$${item.price}</p>
        </div>
        <button class="cart-item-remove" data-index="${i}" aria-label="Remove ${item.name}">×</button>
      </div>
    `).join('');
    cartItemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const index = parseInt(btn.dataset.index, 10);
        cart.splice(index, 1);
        renderCart();
      });
    });
  } else {
    cartCountEl.classList.remove('has-items');
    cartFooterEl.style.display = 'none';
    cartItemsEl.innerHTML = '<div class="cart-empty"><p>Your cart is empty.<br/>Discover our collection.</p></div>';
  }
}

function addToCart(name, price) {
  cart.push({ name, price: parseInt(price, 10) });
  renderCart();
  showToast(`✦ ${name} added to your selection`, 'success');
}

document.querySelectorAll('.btn-add-cart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    addToCart(btn.dataset.name, btn.dataset.price);
    // Animate button
    btn.textContent = 'Added ✓';
    btn.style.background = '#4CAF50';
    setTimeout(() => {
      btn.textContent = 'Add to Cart';
      btn.style.background = '';
    }, 1500);
  });
});

// ============================================================
// 7. TOAST NOTIFICATIONS
// ============================================================
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message, type = 'success') {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.className = `toast ${type} show`;
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

// ============================================================
// 8. SCENT PROFILE — Interactive Pyramid
// ============================================================
const scentData = {
  noir: {
    top: ['Bergamot', 'Black Pepper', 'Cardamom'],
    heart: ['Black Oud', 'Cedarwood', 'Dark Rose'],
    base: ['Amber', 'Musk', 'Vanilla'],
  },
  rose: {
    top: ['Lychee', 'Pink Pepper', 'Bergamot'],
    heart: ['Bulgarian Rose', 'Peony', 'Jasmine'],
    base: ['White Musk', 'Sandalwood', 'Cashmere'],
  },
  oud: {
    top: ['Saffron', 'Cardamom', 'Nutmeg'],
    heart: ['Agarwood', 'Patchouli', 'Leather'],
    base: ['Vetiver', 'Labdanum', 'Dark Amber'],
  },
};

const topNotesEl = document.getElementById('topNotes');
const heartNotesEl = document.getElementById('heartNotes');
const baseNotesEl = document.getElementById('baseNotes');
const scentTabs = document.querySelectorAll('.scent-tab');

function updatePyramid(perfume) {
  const data = scentData[perfume];
  function setNotes(el, notes) {
    el.innerHTML = '';
    notes.forEach((note, i) => {
      const span = document.createElement('span');
      span.className = 'tier-note';
      span.textContent = note;
      span.style.animationDelay = `${i * 0.07}s`;
      el.appendChild(span);
    });
  }
  setNotes(topNotesEl, data.top);
  setNotes(heartNotesEl, data.heart);
  setNotes(baseNotesEl, data.base);
}

scentTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    scentTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    updatePyramid(tab.dataset.perfume);
  });
});

// ============================================================
// 9. TESTIMONIALS CAROUSEL
// ============================================================
const track = document.getElementById('testimonialsTrack');
const tPrev = document.getElementById('tPrev');
const tNext = document.getElementById('tNext');
const tDotsContainer = document.getElementById('tDots');
const cards = track.querySelectorAll('.testimonial-card');
let currentSlide = 0;
let autoSlideTimer;

function getCardWidth() {
  return cards[0].getBoundingClientRect().width + 28; // gap = 28px
}

function goToSlide(index) {
  const count = cards.length;
  currentSlide = (index + count) % count;
  track.style.transform = `translateX(-${currentSlide * getCardWidth()}px)`;
  tDotsContainer.querySelectorAll('.t-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

// Build dots
cards.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = `t-dot${i === 0 ? ' active' : ''}`;
  dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
  dot.addEventListener('click', () => {
    goToSlide(i);
    resetAutoSlide();
  });
  tDotsContainer.appendChild(dot);
});

tPrev.addEventListener('click', () => { goToSlide(currentSlide - 1); resetAutoSlide(); });
tNext.addEventListener('click', () => { goToSlide(currentSlide + 1); resetAutoSlide(); });

function startAutoSlide() {
  autoSlideTimer = setInterval(() => goToSlide(currentSlide + 1), 4500);
}
function resetAutoSlide() {
  clearInterval(autoSlideTimer);
  startAutoSlide();
}
startAutoSlide();

// Touch/swipe support
let touchStartX = 0;
track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend', (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
    resetAutoSlide();
  }
});

// ============================================================
// 10. NEWSLETTER FORM
// ============================================================
const newsletterForm = document.getElementById('newsletterForm');
const emailInput = document.getElementById('emailInput');
const formError = document.getElementById('formError');

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    formError.textContent = 'Please enter your email address.';
    emailInput.style.borderBottom = '1px solid rgba(229,96,96,0.6)';
    return;
  }
  if (!emailRegex.test(email)) {
    formError.textContent = 'Please enter a valid email address.';
    emailInput.style.borderBottom = '1px solid rgba(229,96,96,0.6)';
    return;
  }

  formError.textContent = '';
  emailInput.style.borderBottom = '';
  emailInput.value = '';
  showToast('✦ Welcome to the House of AURA. Expect the extraordinary.', 'success');
});

emailInput.addEventListener('input', () => {
  formError.textContent = '';
  emailInput.style.borderBottom = '';
});

// ============================================================
// 11. SMOOTH SCROLL for anchor links
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============================================================
// 12. PRODUCT CARD 3D TILT
// ============================================================
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ============================================================
// Initial render
// ============================================================
renderCart();
