/* ============================================================
   COOKSY — main.js
   ============================================================ */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── NAV ─────────────────────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const navOverlay = document.getElementById('nav-overlay');
const overlayClose = document.getElementById('nav-overlay-close');

hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  navOverlay.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});
if (overlayClose) {
  overlayClose.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navOverlay.classList.remove('open');
    document.body.style.overflow = '';
  });
}
navOverlay.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navOverlay.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ── HERO LOAD ANIMATION ─────────────────────────────────── */
function initHero() {
  if (prefersReducedMotion) {
    document.querySelectorAll('.hero-headline .word, #hero-tag, #hero-subline, #hero-cta')
      .forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
    document.getElementById('hero-tag').classList.add('visible');
    return;
  }
  const words = document.querySelectorAll('.hero-headline .word');
  words.forEach((word, i) => {
    setTimeout(() => word.classList.add('visible'), 120 + i * 65);
  });
  const lastDelay = 120 + (words.length - 1) * 65 + 500;
  setTimeout(() => document.getElementById('hero-subline').classList.add('visible'), lastDelay);
  setTimeout(() => document.getElementById('hero-cta').classList.add('visible'),     lastDelay + 200);
  setTimeout(() => document.getElementById('hero-tag').classList.add('visible'),     lastDelay + 400);
}

/* ── HERO PARALLAX EXIT ──────────────────────────────────── */
function heroParallax() {
  if (prefersReducedMotion) return;
  const hero    = document.getElementById('hero');
  const content = document.getElementById('hero-content');
  if (!hero || !content) return;
  const scrolled = window.scrollY;
  const heroH    = hero.offsetHeight;
  if (scrolled <= heroH) {
    const progress = scrolled / (heroH * 0.8);
    content.style.opacity   = String(Math.max(0, 1 - progress));
    content.style.transform = `translateY(-${scrolled * 0.25}px)`;
  }
}
window.addEventListener('scroll', heroParallax, { passive: true });

/* ── SLOGAN WORD-REVEAL ───────────────────────────────────── */
function initSlogan() {
  const text     = "A kitchen that actually knows what's in it — and knows what to do about it.";
  const sentence = document.getElementById('slogan-sentence');
  if (!sentence) return;

  sentence.innerHTML = text.split(' ').map(w => `<span class="slogan-word">${w}</span>`).join(' ');
  const wordEls = sentence.querySelectorAll('.slogan-word');

  if (prefersReducedMotion) {
    wordEls.forEach(w => w.classList.add('lit'));
    return;
  }

  function onScroll() {
    const section = document.getElementById('slogan');
    if (!section) return;
    const rect  = section.getBoundingClientRect();
    const total = section.offsetHeight - window.innerHeight;
    const p     = Math.max(0, Math.min(1, -rect.top / total));
    const litCount = Math.floor(p * wordEls.length * 1.1);
    wordEls.forEach((w, i) => w.classList.toggle('lit', i < litCount));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── TESTIMONIALS CAROUSEL ───────────────────────────────── */
const TESTIMONIALS = [
  { quote: "Finally stopped throwing out spinach every week. Cooksy told me exactly what to make before it went bad.", by: "Priya S., Home Cook",        img: "https://i.pravatar.cc/150?img=47" },
  { quote: "The pantry voice add is shockingly good. I just talk while I unpack groceries. Game changer.",            by: "Daniel K., Meal Prepper",    img: "https://i.pravatar.cc/150?img=11" },
  { quote: "It suggested pasta primavera on a Tuesday with stuff I forgot I had. I was genuinely impressed.",         by: "Maya L., Busy Parent",       img: "https://i.pravatar.cc/150?img=44" },
  { quote: "Calorie tracking without the stress. I log a handful and it just figures it out. Love it.",               by: "Raj T., Fitness Enthusiast", img: "https://i.pravatar.cc/150?img=13" },
  { quote: "No scanning, no barcode, no setup. I've tried everything. This is the one that actually stuck.",          by: "Aisha M., Grad Student",     img: "https://i.pravatar.cc/150?img=48" },
  { quote: "Cooksy nudged me about my yogurt. Made a smoothie bowl. Genuinely saved my Monday.",                     by: "Chris W., Home Chef",        img: "https://i.pravatar.cc/150?img=15" },
];

function initTestimonials() {
  const stage = document.getElementById('testi-stage');
  if (!stage) return;

  let order = [0, 1, 2, 3, 4, 5];
  const cardEls = [];

  TESTIMONIALS.forEach((t) => {
    const wrap = document.createElement('div');
    wrap.className = 'testi-card-wrap';

    const card = document.createElement('div');
    card.className = 'testi-card';

    const cornerLine = document.createElement('span');
    cornerLine.className = 'testi-corner-line';

    const inner = document.createElement('div');
    inner.className = 'testi-card-inner';
    inner.innerHTML = `
      <img class="testi-avatar" src="${t.img}" alt="${t.by}" loading="lazy" width="48" height="48">
      <p class="testi-quote">"${t.quote}"</p>
      <p class="testi-by">— ${t.by}</p>
    `;

    card.appendChild(cornerLine);
    card.appendChild(inner);
    wrap.appendChild(card);
    stage.appendChild(wrap);
    cardEls.push({ wrap, card, cornerLine });
  });

  function applyPositions() {
    const isMobile = window.innerWidth < 768;
    const cardW    = isMobile ? 260 : 340;
    const step     = cardW / 1.5;

    order.forEach((tIdx, i) => {
      const pos      = i - 2;
      const isCenter = pos === 0;
      const { wrap, card, cornerLine } = cardEls[tIdx];

      const tx      = pos * step;
      const ty      = isCenter ? -65 : (Math.abs(pos) % 2 === 0 ? 15 : -15);
      const rot     = isCenter ? 0   : pos * 2.5;
      const opacity = Math.abs(pos) > 2 ? 0 : 1;
      const zIndex  = isCenter ? 10  : Math.max(0, 6 - Math.abs(pos));

      wrap.style.transform    = `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) rotate(${rot}deg)`;
      wrap.style.zIndex       = zIndex;
      wrap.style.opacity      = opacity;
      wrap.style.pointerEvents = opacity === 0 ? 'none' : 'auto';
      card.style.width        = cardW + 'px';
      card.style.height       = cardW + 'px';

      if (isCenter) {
        card.classList.add('testi-card--center');
        cornerLine.style.background = 'rgba(206,241,123,0.4)';
        wrap.style.cursor = 'default';
        wrap.onclick = null;
      } else {
        card.classList.remove('testi-card--center');
        cornerLine.style.background = 'rgba(8,71,52,0.2)';
        wrap.style.cursor = 'pointer';
        const capturedPos = pos;
        wrap.onclick = () => {
          if (capturedPos < 0) { for (let j = 0; j < Math.abs(capturedPos); j++) step_(-1); }
          else                  { for (let j = 0; j < capturedPos;            j++) step_(1);  }
        };
      }
    });
  }

  function step_(dir) {
    if (dir > 0) order.push(order.shift());
    else         order.unshift(order.pop());
    applyPositions();
  }

  const prevBtn = document.getElementById('testi-prev');
  const nextBtn = document.getElementById('testi-next');
  if (prevBtn) prevBtn.addEventListener('click', () => step_(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => step_(1));

  applyPositions();
  window.addEventListener('resize', applyPositions, { passive: true });
}

/* ── PROBLEM — PINNED CARD SEQUENCE ──────────────────────── */
function initProblemScroll() {
  if (typeof gsap === 'undefined' || prefersReducedMotion) {
    ['stat-1','stat-2','stat-3'].forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.style.opacity = '1'; el.style.transform = 'translateY(-50%)'; }
    });
    return;
  }

  const section = document.getElementById('problem');
  const pin     = document.getElementById('problem-pin');
  const heading = document.getElementById('problem-heading');
  const stat1   = document.getElementById('stat-1');
  const stat2   = document.getElementById('stat-2');
  const stat3   = document.getElementById('stat-3');
  if (!section || !stat1) return;

  if (window.innerWidth < 768) return;

  gsap.set([stat1, stat2, stat3], { x: '110vw', opacity: 0 });

  let cardAnimated = [false, false, false];
  let headingFaded = false;

  ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: '+=1200',
    pin: pin,
    pinSpacing: true,
    anticipatePin: 1,
    onUpdate: (self) => {
      if (self.progress >= 0.10 && !cardAnimated[0]) {
        cardAnimated[0] = true;
        gsap.to(stat1, { x: 0, opacity: 1, duration: 0.45, ease: 'power3.out' });
      }
      if (self.progress >= 0.35 && !cardAnimated[1]) {
        cardAnimated[1] = true;
        gsap.to(stat2, { x: 0, opacity: 1, duration: 0.45, ease: 'power3.out' });
      }
      if (self.progress >= 0.60 && !cardAnimated[2]) {
        cardAnimated[2] = true;
        gsap.to(stat3, { x: 0, opacity: 1, duration: 0.45, ease: 'power3.out' });
      }
      if (self.progress >= 0.85 && !headingFaded) {
        headingFaded = true;
        gsap.to(heading, { opacity: 0, duration: 0.3, delay: 0.2, ease: 'power2.in' });
      }
    }
  });
}

/* ── FIX / QUIETLY ───────────────────────────────────────── */
function initFixQuietly() {
  const section = document.getElementById('fix-quietly');
  const pin     = document.getElementById('fix-quietly-pin');
  const line1   = document.getElementById('fq-line-1');
  const line2   = document.getElementById('fq-line-2');
  if (!section || !pin || !line1 || !line2) return;

  if (window.innerWidth < 768 || prefersReducedMotion) {
    line1.style.opacity = '1'; line1.style.transform = 'none';
    line2.style.opacity = '1'; line2.style.transform = 'none';
    return;
  }

  gsap.set([line1, line2], { opacity: 0, y: 60 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      pin: pin,
      pinSpacing: false,
      scrub: 1.5,
      anticipatePin: 1,
    }
  });

  tl
    .to(line1, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' })
    .to(line1, { y: -40, duration: 0.6, ease: 'power2.in' }, '+=0.6')
    .to(line2, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, '-=0.3');
}

/* ── HOW IT WORKS — STEP CARD STAGGER ───────────────────── */
function initStepCards() {
  if (prefersReducedMotion) {
    document.querySelectorAll('.step-card').forEach(c => c.classList.add('visible'));
    return;
  }

  const cards = document.querySelectorAll('.step-card');
  const fill  = document.getElementById('steps-progress-fill');

  if (typeof IntersectionObserver === 'undefined') {
    cards.forEach(c => c.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = parseInt(entry.target.dataset.idx || 0, 10);
        setTimeout(() => entry.target.classList.add('visible'), idx * 150);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  cards.forEach((card, i) => {
    card.dataset.idx = i;
    observer.observe(card);
  });

  if (fill && typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.create({
      trigger: '#how-it-works',
      start: 'top 60%',
      end: 'bottom 80%',
      onUpdate: self => { fill.style.width = `${self.progress * 100}%`; },
    });
  }
}

/* ── GSAP GENERIC ANIMATIONS ─────────────────────────────── */
function initGSAP() {
  if (typeof gsap === 'undefined' || prefersReducedMotion) {
    document.querySelectorAll('.gsap-fade-up,.gsap-slide-left,.gsap-slide-right,.tagline-line')
      .forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('.gsap-fade-up').forEach(el => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
    });
  });

  gsap.utils.toArray('.gsap-slide-left').forEach(el => {
    gsap.to(el, {
      opacity: 1, x: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none none' },
    });
  });

  gsap.utils.toArray('.gsap-slide-right').forEach(el => {
    gsap.to(el, {
      opacity: 1, x: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none none' },
    });
  });

  // Brand tagline — scrubbed opacity animation, text in from bottom
  const section = document.getElementById('brand-tagline');
  const line1   = document.getElementById('tagline-line-1');
  const line2   = document.getElementById('tagline-line-2');
  if (section && line1 && line2) {
    gsap.set([line1, line2], { opacity: 0, y: 20 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        scrub: 1.5,
      }
    });
    tl
      .to(line1, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' })
      .to(line2, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, '+=0.3');
  }
}

/* ── FEATURES — INTERSECTION OBSERVER (translateX) ──────── */
function initFeatures() {
  const panels = document.querySelectorAll('.feature-panel');
  if (!panels.length) return;

  if (prefersReducedMotion || window.innerWidth < 768) {
    panels.forEach(p => p.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  panels.forEach(p => observer.observe(p));
}

/* ── FAQ ACCORDION ───────────────────────────────────────── */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn    = item.querySelector('.faq-btn');
    const answer = item.querySelector('.faq-answer');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(open => {
        open.classList.remove('open');
        open.querySelector('.faq-answer').style.maxHeight = null;
        open.querySelector('.faq-btn').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ── CONFETTI ────────────────────────────────────────────── */
function launchConfetti() {
  const colors = ['#CEF17B','#AADD66','#084734','#F5EFE3','#EFE7D5'];
  const count  = 120;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.style.cssText = [
      'position:fixed',
      `width:${Math.random() * 10 + 6}px`,
      `height:${Math.random() * 10 + 6}px`,
      `background:${colors[Math.floor(Math.random() * colors.length)]}`,
      `border-radius:${Math.random() > 0.5 ? '50%' : '2px'}`,
      `left:${Math.random() * 100}vw`,
      'top:-20px',
      'z-index:9999',
      'pointer-events:none',
      'opacity:1',
    ].join(';');
    document.body.appendChild(el);
    const duration = Math.random() * 2000 + 1500;
    const xDrift   = (Math.random() - 0.5) * 200;
    el.animate([
      { transform: `translateY(0) translateX(0) rotate(0deg)`, opacity: 1 },
      { transform: `translateY(100vh) translateX(${xDrift}px) rotate(${Math.random() * 720}deg)`, opacity: 0 },
    ], { duration, easing: 'cubic-bezier(0.25,0.46,0.45,0.94)', fill: 'forwards' })
      .onfinish = () => el.remove();
  }
}

function showToast() {
  const toast = document.createElement('div');
  toast.className = 'confetti-toast';
  toast.innerHTML = `
    <button class="toast-close" aria-label="Close">&#x2715;</button>
    <div class="toast-emoji">&#x1F389;</div>
    <div class="toast-heading">You're on the list.</div>
    <p class="toast-sub">We'll send you an invite when your spot opens. Slow and steady.</p>
  `;
  document.body.appendChild(toast);
  toast.querySelector('.toast-close').addEventListener('click', () => {
    toast.style.transition = 'opacity 0.2s ease';
    toast.style.opacity    = '0';
    setTimeout(() => toast.remove(), 220);
  });
}

/* ── GOOGLE SHEETS INTEGRATION ───────────────────────────── */
// Replace with your Apps Script Web App URL from:
// Google Sheets → Extensions → Apps Script → Deploy
const SHEETS_URL = 'https://script.google.com/macros/s/AKfycbyWshQbNMuJBSRF4GPU85Nouahzh2ByxpZ8SLw3sTYD2KoR_0tuHhQFHPH8ukCKfb2y/exec';

async function sendToSheets(name, email) {
  try {
    const params = new URLSearchParams({ name, email });
    await fetch(`${SHEETS_URL}?${params.toString()}`, {
      method: 'GET',
      mode: 'no-cors'
    });
  } catch (err) {
    console.warn('Sheets sync failed silently:', err);
  }
}

/* ── WAITLIST FORM ───────────────────────────────────────── */
function initWaitlistForm() {
  const form = document.getElementById('waitlist-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name  = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    if (!name || !email) return;

    sendToSheets(name, email);

    if (!prefersReducedMotion) {
      launchConfetti();
      setTimeout(showToast, 500);
    }
  });
}

/* ── UI SHOWCASE — 3D TILT + SCROLL ENTRY ────────────────── */
function initUIShowcase() {
  if (prefersReducedMotion) {
    document.querySelectorAll('.ui-showcase').forEach(el => el.classList.add('ui-visible'));
    return;
  }

  // 3D tilt on hover
  document.querySelectorAll('.ui-showcase').forEach(showcase => {
    const img = showcase.querySelector('.ui-img');
    if (!img) return;

    showcase.addEventListener('mousemove', (e) => {
      const rect = showcase.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      img.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${y * -12}deg) translateZ(20px) scale(1.02)`;
      img.style.boxShadow = `${x * -20}px ${y * -20}px 60px rgba(8,71,52,0.20), 0 24px 64px rgba(8,71,52,0.15), 0 2px 0 rgba(255,255,255,0.8) inset`;
    });

    showcase.addEventListener('mouseleave', () => {
      img.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) translateZ(0px) scale(1)';
      img.style.boxShadow = '0 2px 0 rgba(255,255,255,0.8) inset, 0 24px 64px rgba(8,71,52,0.18), 0 8px 24px rgba(8,71,52,0.12)';
    });
  });

  // Scroll entry via IntersectionObserver
  const uiObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('ui-visible');
        uiObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.ui-showcase').forEach(el => uiObserver.observe(el));
}

/* ── INIT ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initHero();
  initSlogan();
  initGSAP();
  initTestimonials();
  initStepCards();
  initFeatures();
  initFAQ();
  initWaitlistForm();
  initUIShowcase();
  requestAnimationFrame(() => {
    initProblemScroll();
    initFixQuietly();
    if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
  });
});
