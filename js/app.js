/* ============================================
   ParkSmart – app.js
   Real-time parking simulation & interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ── Hamburger menu ──────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });
  }

  // ── Smooth scroll for nav links ─────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        navLinks && navLinks.classList.remove('open');
      }
    });
  });

  // ── Parking lots data ────────────────────────
  const lots = [
    {
      name: 'Lot A – Mərkəzi Parking',
      addr: 'Nizami küç. 45, Bakı',
      dist: '280m',
      price: '₼1.50/saat',
      total: 8,
      empty: 5,
      full: 2,
      reserved: 1,
      color: 'green',
    },
    {
      name: 'Lot B – AVM Parkı',
      addr: 'İstiqlaliyyət küç. 12',
      dist: '520m',
      price: '₼2.00/saat',
      total: 8,
      empty: 1,
      full: 7,
      reserved: 0,
      color: 'red',
    },
  ];

  let selectedLot = 0;

  // ── Lot card click handler ───────────────────
  const plotCards = document.querySelectorAll('.plot-card');
  const navBtn    = document.getElementById('navBtn');

  plotCards.forEach((card, idx) => {
    card.addEventListener('click', () => {
      plotCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      selectedLot = idx;
      const lotNames = ['Lot A-ya', 'Lot B-yə'];
      if (navBtn) {
        navBtn.innerHTML = `<i class="ti ti-navigation"></i> ${lotNames[idx]} Naviqasiya Başlat`;
      }
    });
  });

  // ── Navigation button ────────────────────────
  if (navBtn) {
    navBtn.addEventListener('click', () => {
      const lot = lots[selectedLot];
      showToast(`📍 ${lot.name} üçün naviqasiya başladı! Məsafə: ${lot.dist}`);
    });
  }

  // ── Bottom nav tabs ──────────────────────────
  document.querySelectorAll('.pnav').forEach((nav, idx) => {
    nav.addEventListener('click', () => {
      document.querySelectorAll('.pnav').forEach(n => n.classList.remove('active'));
      nav.classList.add('active');
    });
  });

  // ── Live stats simulation ────────────────────
  let emptyCount = 47;
  let fullCount  = 83;

  const ecEl = document.getElementById('ec');
  const fcEl = document.getElementById('fc');

  function updateLiveStats() {
    const delta = Math.random() > 0.5 ? 1 : -1;
    emptyCount = Math.max(25, Math.min(65, emptyCount + delta));
    fullCount  = Math.max(55, Math.min(105, fullCount - delta));

    if (ecEl) ecEl.textContent = emptyCount;
    if (fcEl) fcEl.textContent = fullCount;
  }

  setInterval(updateLiveStats, 3000);

  // ── Toast notification ───────────────────────
  function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: #0f1624;
      color: #e8eef5;
      border: 0.5px solid #1e2d3d;
      border-radius: 12px;
      padding: 12px 24px;
      font-size: 13px;
      z-index: 9999;
      opacity: 0;
      transition: opacity 0.3s ease, transform 0.3s ease;
      max-width: 90vw;
      text-align: center;
      box-shadow: 0 8px 32px rgba(0,0,0,0.4);
    `;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // ── Intersection Observer – animate on scroll ─
  const animTargets = document.querySelectorAll(
    '.problem-card, .feature-item, .step, .team-card, .fin-card'
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animation = 'fade-up 0.5s ease both';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  animTargets.forEach((el) => {
    el.style.opacity = '0';
    observer.observe(el);
  });

  // ── Add fade-up keyframe dynamically if needed ─
  if (!document.getElementById('ps-keyframes')) {
    const style = document.createElement('style');
    style.id = 'ps-keyframes';
    style.textContent = `
      @keyframes fade-up {
        from { opacity: 0; transform: translateY(20px); }
        to   { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }

  console.log('%c🅿 ParkSmart yükləndi', 'color: #4a9eff; font-size:16px; font-weight:bold;');
  console.log('%cBakı\'nın ağıllı parking sistemi', 'color: #00c97a; font-size:12px;');
});
