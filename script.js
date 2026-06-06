// ================================
//  Kadambari Beauty Studio — JS
// ================================

// ---------- Scroll Reveal ----------
const revealElements = document.querySelectorAll('.card, .membership-inner, .appt-content');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.65s ease, transform 0.65s ease';
  revealObserver.observe(el);
});

document.addEventListener('DOMContentLoaded', () => {
  // Re-trigger for elements already in viewport
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }
  });
});

// Callback to apply visible class
const applyVisible = (el) => {
  el.style.opacity = '1';
  el.style.transform = 'translateY(0)';
};

revealObserver.disconnect();
const observer2 = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) applyVisible(entry.target);
  });
}, { threshold: 0.12 });
revealElements.forEach(el => observer2.observe(el));


// ---------- Navbar Scroll Effect ----------
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.style.background = 'rgba(255,253,250,0.95)';
    navbar.style.backdropFilter = 'blur(12px)';
    navbar.style.boxShadow = '0 2px 20px rgba(194,24,91,0.1)';
    navbar.style.position = 'fixed';
    navbar.style.top = '0';
    navbar.style.left = '0';
    navbar.style.right = '0';
    navbar.style.padding = '14px 40px';
    navbar.style.zIndex = '100';
    navbar.style.transition = 'all 0.3s';
  } else {
    navbar.style.background = 'transparent';
    navbar.style.boxShadow = 'none';
    navbar.style.position = 'relative';
    navbar.style.padding = '';
    navbar.style.backdropFilter = '';
  }
});


// ---------- Floating Buttons Pulse ----------
const floatBtns = document.querySelectorAll('.float-btn');
floatBtns.forEach((btn, i) => {
  btn.style.animationDelay = `${i * 0.3}s`;
});

// Add pulse animation via JS
const style = document.createElement('style');
style.textContent = `
  @keyframes pulse-ring {
    0%   { transform: scale(1); box-shadow: 0 0 0 0 rgba(194,24,91,0.4); }
    70%  { transform: scale(1); box-shadow: 0 0 0 12px rgba(194,24,91,0); }
    100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(194,24,91,0); }
  }
  @keyframes pulse-wa {
    0%   { box-shadow: 0 0 0 0 rgba(37,211,102,0.5); }
    70%  { box-shadow: 0 0 0 12px rgba(37,211,102,0); }
    100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); }
  }
  .call-btn    { animation: pulse-ring 2.5s infinite 0.3s; }
  .whatsapp-btn{ animation: pulse-wa  2.5s infinite 0.9s; }
  .call-btn:hover, .whatsapp-btn:hover { animation: none; }
`;
document.head.appendChild(style);


// ---------- Smooth Scroll for anchor links ----------
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ---------- Card hover shimmer ----------
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(252,228,236,0.5), #ffffff 60%)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '#ffffff';
  });
});


// ---------- Greeting Banner (first visit) ----------
const isFirstVisit = !sessionStorage.getItem('visited');
if (isFirstVisit) {
  sessionStorage.setItem('visited', '1');
  const banner = document.createElement('div');
  banner.innerHTML = `
    <span>✦ Welcome! Book your appointment today — call or WhatsApp us ✦</span>
    <button onclick="this.parentElement.remove()" aria-label="Close">✕</button>
  `;
  Object.assign(banner.style, {
    background: 'linear-gradient(90deg, #c2185b, #880e4f)',
    color: 'white',
    padding: '10px 20px',
    textAlign: 'center',
    fontSize: '0.82rem',
    letterSpacing: '1px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    position: 'relative',
    zIndex: '200',
  });
  banner.querySelector('button').style.cssText =
    'background:none;border:none;color:white;cursor:pointer;font-size:1rem;opacity:0.7;';
  document.body.prepend(banner);
}
