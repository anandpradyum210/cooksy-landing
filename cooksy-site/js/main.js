/* ============================================================
   COOKSY — main.js
   ============================================================ */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── NAV ─────────────────────────────────────────────────── */
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const navOverlay = document.getElementById('nav-overlay');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 80);
}, { passive: true });

hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  navOverlay.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

navOverlay.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navOverlay.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ── HERO LOAD ANIMATION ────────────────────────────────── */
function initHero() {
  if (prefersReducedMotion) {
    document.querySelectorAll('.hero-headline .word, #hero-tag, #hero-subline, #hero-cta')
      .forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
    document.getElementById('hero-tag').classList.add('visible');
    return;
  }

  const words = document.querySelectorAll('.hero-headline .word');
  words.forEach((word, i) => {
    setTimeout(() => word.classList.add('visible'), 120 + i * 65);
  });

  const lastDelay = 120 + (words.length - 1) * 65 + 500;
  setTimeout(() => document.getElementById('hero-subline').classList.add('visible'), lastDelay);
  setTimeout(() => document.getElementById('hero-cta').classList.add('visible'), lastDelay + 200);
  setTimeout(() => document.getElementById('hero-tag').classList.add('visible'), lastDelay + 400);
}

/* ── HERO PARALLAX EXIT ──────────────────────────────────── */
function heroParallax() {
  if (prefersReducedMotion) return;
  const hero = document.getElementById('hero');
  const content = document.getElementById('hero-content');
  const heroH = hero.offsetHeight;
  const scrolled = window.scrollY;
  if (scrolled <= heroH) {
    const progress = scrolled / (heroH * 0.8);
    const opacity = Math.max(0, 1 - progress);
    const translateY = scrolled * 0.25;
    content.style.opacity = opacity;
    content.style.transform = `translateY(-${translateY}px)`;
  }
}

/* ── INTERSECTION OBSERVER (generic fade-up / slide) ─────── */
function initScrollAnimations() {
  if (prefersReducedMotion) {
    document.querySelectorAll('.fade-up, .slide-left, .slide-right, .slogan-phrase, .roma-svg, .tagline-word')
      .forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fade-up, .slide-left, .slide-right, .slogan-phrase, .roma-svg, .tagline-word')
    .forEach(el => observer.observe(el));
}

/* ── TESTIMONIALS ────────────────────────────────────────── */
const TESTIMONIALS = [
  { name: 'Aisha, 36',        quote: 'I used to throw out half my fridge on Sundays. Last week I threw out one onion.' },
  { name: 'Marco, 28',        quote: 'It just told me what to make. I didn\'t have to think.' },
  { name: 'Jen, 34',          quote: 'The expiry reminders are the whole thing for me. I forgot bread existed in my freezer for three months.' },
  { name: 'Diego, 27',        quote: 'Cooking for one used to mean wilted spinach. Now I actually finish what I buy.' },
  { name: 'Priya, 22',        quote: 'First app that respects my budget AND my taste buds.' },
  { name: 'Tom, 41',          quote: 'It\'s been a week. I\'ve cooked five times. I usually cook twice.' },
  { name: 'Sara + James, 31', quote: 'We share the kitchen now. The shopping carts for Costco runs are genius.' },
  { name: 'Kenji, 24',        quote: 'Finally something between ramen and DoorDash.' },
  { name: 'Margaret, 58',     quote: 'I\'ve cooked for fifty years. Cooksy still showed me three things I didn\'t know.' },
  { name: 'Lina, 34',         quote: 'My partner and I argue less about dinner now. That\'s the whole review.' },
  { name: 'Frank, 64',        quote: 'Even an old dog learns when the recipe\'s right in front of him.' },
  { name: 'Dev, 33',          quote: 'Calm app. Calm kitchen. That\'s the whole pitch.' },
];

const AVATAR_COLORS = [
  '#E85D4F','#F4A340','#F2C744','#7BAE5C',
  '#9B6BB8','#4A90D9','#E8844F','#5BAE8A',
  '#C44F8A','#7BAE5C','#E85D4F','#9B6BB8',
];

function initTestimonials() {
  const field = document.getElementById('testimonials-field');
  if (!field) return;

  const fieldW = field.offsetWidth || window.innerWidth;
  const fieldH = field.offsetHeight || 500;

  // Build 32 avatar positions (pseudo-random but stable)
  const positions = [];
  const seed = (n) => ((Math.sin(n * 9301 + 49297) * 233280) % 1 + 1) % 1;
  for (let i = 0; i < 32; i++) {
    positions.push({
      x: 4 + seed(i * 3) * 92,    // % of width
      y: 4 + seed(i * 3 + 1) * 88, // % of height
      size: 48 + Math.floor(seed(i * 3 + 2) * 16), // 48–64px
      tIndex: i % TESTIMONIALS.length,
      color: AVATAR_COLORS[i % AVATAR_COLORS.length],
    });
  }

  const avatarEls = [];

  positions.forEach((pos, i) => {
    const t = TESTIMONIALS[pos.tIndex];
    const initials = t.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

    // wrapper (positions bubble relative to avatar)
    const wrapper = document.createElement('div');
    wrapper.style.cssText = `
      position:absolute;
      left:${pos.x}%;
      top:${pos.y}%;
      transform:translate(-50%,-50%);
    `;

    // avatar circle
    const dot = document.createElement('div');
    dot.className = 'avatar-dot';
    dot.style.cssText = `
      width:${pos.size}px;
      height:${pos.size}px;
      background:${pos.color};
      font-size:${Math.floor(pos.size * 0.33)}px;
    `;
    dot.textContent = initials;

    // speech bubble
    const bubble = document.createElement('div');
    bubble.className = 'speech-bubble';
    bubble.innerHTML = `
      <div class="bubble-name">${t.name}</div>
      <div class="bubble-quote">"${t.quote}"</div>
    `;

    wrapper.appendChild(bubble);
    wrapper.appendChild(dot);
    field.appendChild(wrapper);
    avatarEls.push({ dot, bubble, wrapper });

    // hover: show bubble
    dot.addEventListener('mouseenter', () => bubble.classList.add('show'));
    dot.addEventListener('mouseleave', () => {
      if (!bubble.dataset.autoShown) bubble.classList.remove('show');
    });
  });

  // Random cycle
  if (prefersReducedMotion) return;

  let activeIndices = new Set();

  function showRandom() {
    // hide current
    activeIndices.forEach(idx => {
      const b = avatarEls[idx].bubble;
      delete b.dataset.autoShown;
      b.classList.remove('show');
    });
    activeIndices.clear();

    setTimeout(() => {
      const count = 2 + Math.floor(Math.random() * 2);
      const available = avatarEls.map((_, i) => i);
      for (let c = 0; c < count; c++) {
        if (!available.length) break;
        const pick = Math.floor(Math.random() * available.length);
        const idx = available.splice(pick, 1)[0];
        activeIndices.add(idx);
        const b = avatarEls[idx].bubble;
        b.dataset.autoShown = '1';
        b.classList.add('show');
      }
    }, 600);
  }

  showRandom();
  setInterval(showRandom, 4500);
}

/* ── PROBLEM SCROLL-DRIVEN ───────────────────────────────── */
function initProblemScroll() {
  const section = document.getElementById('problem');
  if (!section) return;

  // Mobile: skip scroll-driven, everything static
  if (window.innerWidth < 768) return;
  if (prefersReducedMotion) return;

  const cards = document.getElementById('problem-cards');
  const s1 = document.getElementById('stat-1');
  const s2 = document.getElementById('stat-2');
  const s3 = document.getElementById('stat-3');
  const heading = document.getElementById('problem-heading');
  const fixText = document.getElementById('fix-text');
  const cooksyWord = document.getElementById('cooksy-word');
  const restWords = document.getElementById('rest-words');
  const quietlyStage = document.getElementById('quietly-stage');

  // initial hidden states
  cards.style.opacity = '0';
  s1.style.transform = 'translateY(120%)';
  s2.style.transform = 'translateY(120%)';
  s3.style.transform = 'translateY(120%)';
  fixText.style.transform = 'translateX(-100vw)';
  quietlyStage.style.opacity = '0';

  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function onScroll() {
    const rect = section.getBoundingClientRect();
    const sectionH = section.offsetHeight; // 400vh
    const vh = window.innerHeight;

    // progress 0→1 through the full 400vh section
    // starts when top of section hits top of viewport
    const scrolled = -rect.top;
    const totalScroll = sectionH - vh;
    const p = clamp01(scrolled / totalScroll); // 0=start, 1=end

    // Phase 1: 0 → 0.25 — cards rise up
    const p1 = clamp01(p / 0.25);
    cards.style.opacity = String(p1);
    s1.style.transform = `translateY(${lerp(120, 0, clamp01(p1 / 0.33))}%)`;
    s2.style.transform = `translateY(${lerp(120, 0, clamp01((p1 - 0.33) / 0.33))}%)`;
    s3.style.transform = `translateY(${lerp(120, 0, clamp01((p1 - 0.66) / 0.34))}%)`;
    heading.style.opacity = String(clamp01(1 - (p - 0.2) / 0.05));

    // Phase 2: 0.25 → 0.5 — cards exit right, "fix that" enters from left
    const p2raw = (p - 0.25) / 0.25;
    const p2 = clamp01(p2raw);
    if (p >= 0.25) {
      const exitX = lerp(0, 150, p2);
      cards.style.transform = `translateX(${exitX}%)`;
      cards.style.opacity = String(1 - p2);

      const enterX = lerp(-100, 0, p2);
      fixText.style.transform = `translateX(${enterX}%)`;
      fixText.style.opacity = String(p2);
    } else {
      cards.style.transform = 'translateX(0)';
      fixText.style.transform = 'translateX(-100vw)';
      fixText.style.opacity = '0';
    }

    // Phase 3: 0.5 → 0.75 — "Cooksy" zooms, rest fades
    const p3 = clamp01((p - 0.5) / 0.25);
    if (p >= 0.5) {
      const scale = lerp(1, 2.8, p3);
      const fadeOut = clamp01(1 - p3 * 1.5);
      cooksyWord.style.transform = `scale(${scale})`;
      cooksyWord.style.opacity = String(1 - p3 * 0.7);
      restWords.style.opacity = String(clamp01(1 - p3 * 2));
      fixText.style.opacity = String(clamp01(1 - (p3 - 0.7) / 0.3));
      // background shift
      const bg = `rgba(250,247,240,${p3})`;
      section.style.setProperty('--problem-bg', bg);
      document.getElementById('problem-sticky').style.background =
        `color-mix(in srgb, var(--cream) ${(1-p3)*100}%, #FAF7F0 ${p3*100}%)`;
    } else {
      cooksyWord.style.transform = 'scale(1)';
      cooksyWord.style.opacity = '1';
      restWords.style.opacity = '1';
      document.getElementById('problem-sticky').style.background = '';
    }

    // Phase 4: 0.75 → 1 — "Quietly." appears
    const p4 = clamp01((p - 0.75) / 0.25);
    quietlyStage.style.opacity = String(p4);
    if (p4 > 0) {
      fixText.style.opacity = String(clamp01(1 - (p - 0.75) / 0.1));
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── FEATURES SCROLL-DRIVEN ─────────────────────────────── */
function initFeaturesScroll() {
  const section = document.getElementById('features');
  if (!section) return;
  if (window.innerWidth < 768) return; // mobile: static

  const listItems = section.querySelectorAll('.feature-list-item');
  const panels = section.querySelectorAll('.feature-panel');
  const progressFill = document.getElementById('feature-progress-fill');

  function setActive(idx) {
    listItems.forEach((item, i) => item.classList.toggle('active', i === idx));
    panels.forEach((panel, i) => panel.classList.toggle('active', i === idx));
  }

  function onScroll() {
    const rect = section.getBoundingClientRect();
    const sectionH = section.offsetHeight;
    const vh = window.innerHeight;
    const scrolled = -rect.top;
    const total = sectionH - vh;
    const p = Math.max(0, Math.min(1, scrolled / total));

    // update progress bar
    if (progressFill) progressFill.style.height = `${p * 100}%`;

    // 4 features each own 25%
    const featureIdx = Math.min(3, Math.floor(p * 4));
    setActive(featureIdx);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── FAQ ACCORDION ───────────────────────────────────────── */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-btn');
    const answer = item.querySelector('.faq-answer');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // close all
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-answer').style.maxHeight = null;
        openItem.querySelector('.faq-btn').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ── WAITLIST FORM ───────────────────────────────────────── */
function initWaitlistForm() {
  const form = document.getElementById('waitlist-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('waitlist-form-section').style.display = 'none';
    const success = document.getElementById('form-success');
    success.style.display = 'block';
  });
}

/* ── SCROLL LISTENER (combined) ─────────────────────────── */
window.addEventListener('scroll', () => {
  heroParallax();
}, { passive: true });

/* ── INIT ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initHero();
  initScrollAnimations();
  initTestimonials();
  initProblemScroll();
  initFeaturesScroll();
  initFAQ();
  initWaitlistForm();
});
