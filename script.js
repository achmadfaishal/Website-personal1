document.documentElement.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Project data (edit here to update the modal) ---------- */
const PROJECTS = {
  'tiny-fabel-world': {
    cat: 'AI Video',
    title: 'Tiny Fabel World',
    img: 'assets/img/tiny-fabel-world.webp?v=2',
    alt: 'Collage of Tiny Fabel World AI video thumbnails',
    desc: 'A YouTube channel of educational animations, history stories, and product ads produced end-to-end with AI, from storyboarding and AI image and video generation to voice-over and editing. The channel has grown to 33.9K subscribers with 61 uploads, and has reached 16.5M total views (as of 22 December 2026).',
    tags: ['Storyboard', 'AI Image & Video', 'Voice-over', 'Editing'],
    link: { href: 'https://www.youtube.com/@TinyFabelWorld', label: 'Watch on YouTube' },
    link2: { href: 'https://www.tiktok.com/@fakta_unik65', label: 'Watch on TikTok' },
  },
  'soedirman-robotic-team': {
    cat: 'Web Design & Front-End',
    title: 'Soedirman Robotic Team',
    img: 'assets/img/soedirman-robotic-team.webp?v=2',
    alt: 'Soedirman Robotic Team website redesign',
    desc: 'A new look for the website of the Jenderal Soedirman University robotics team (Unsoed Robotics Club), which I made as an intern in the Creative Media management team at Soedirman Robotic Team. My part was the new look, the front-end only. It covers the team profile, news and updates, team management, and an open recruitment page for new members.',
    tags: ['Creative Media Team', 'Web Design', 'Front-End', 'Responsive'],
    link: { href: 'https://achmadfaishal.github.io/SRT/', label: 'View the redesign' },
    cert: {
      title: 'Internship Certificate · SRT 2026',
      sub: 'Management Team, Creative Media · Soedirman Robotic Team',
      img: 'assets/img/sertifikat-srt-internship.webp',
      alt: 'Internship certificate for Achmad Faishal, Management Team Creative Media, Internship SRT 2026, with signatures and ID numbers blurred',
    },
  },
  volunteerhub: {
    cat: 'UI/UX Design · Web',
    title: 'VolunteerHub',
    img: 'assets/img/volunteerhub.webp',
    alt: 'VolunteerHub web design',
    desc: 'A platform to discover and apply for volunteer and internship programs. It includes filtered search, program details, saved opportunities, and an applicant statistics dashboard for organizers.',
    tags: ['UI/UX', 'Web App', 'Figma'],
    link: { href: 'https://www.figma.com/design/2JbgoNkN7FQNpBUPZzDJht/Untitled?node-id=0-1', label: 'View in Figma' },
  },
  swifthire: {
    cat: 'UI/UX Design · Mobile',
    title: 'SwiftHire',
    img: 'assets/img/swifthire.webp',
    alt: 'SwiftHire mobile app design',
    desc: 'A mobile app to discover and apply for volunteer and internship programs, featuring a reels-style video feed, search, an application form, and direct messaging with organizers.',
    tags: ['UI/UX', 'Mobile App', 'Figma', 'UI/UX Competition'],
    link: { href: 'https://www.figma.com/design/73SpUUzdgeLCLd0uAyd8bY/Untitled?node-id=354-1741', label: 'View in Figma' },
    cert: {
      title: 'UI/UX Competition Certificate · IT Fest 2026',
      sub: 'Participant · HIMA TU, Universitas Ngudi Waluyo',
      img: 'assets/img/sertifikat-itfest-uiux.webp',
      alt: 'Certificate of appreciation for Achmad Faishal for participating in the IT Fest 2026 UI/UX Competition organized by HIMA TU, Universitas Ngudi Waluyo',
    },
  },
  'clip-editing': {
    cat: 'Video Editing · Motion Graphics',
    title: 'Motivation Clip Edits',
    img: 'assets/img/clip-editing.webp?v=2',
    alt: 'Frames from an edited vertical TikTok clip',
    desc: 'A short-form TikTok edit made from a talking-head YouTube clip, edited in CapCut with the help of AI. I chose which parts of the long source video to keep, building the clip around a hook, a peak moment, and a closing, then cut it into a vertical video and added kinetic text, stick-figure and object animations (stacked books, a coin stack, gears, a clock), glitch and colour-shift transitions, and on-screen keywords, all paced to the speaker\'s words. The source footage comes from YouTube; the edit is my work.',
    tags: ['CapCut', 'AI-Assisted', 'Video Editing', 'Storytelling', 'Motion Graphics', 'Kinetic Text'],
    link: { href: 'https://www.tiktok.com/@motivation.clip21/video/7722576422925290759', label: 'Watch on TikTok' },
  },
  'commuter-face': {
    cat: 'UI/UX Design · Computer Vision',
    title: 'Commuter Face',
    img: 'assets/img/commuter-face.webp',
    alt: 'Five core flow screens of the Commuter Face app',
    desc: 'A walk-through face payment gate for KRL/MRT, so commuters can pass without tapping a card. I designed the enrollment app flow (welcome, e-KTP verification, an interactive selfie with blink detection, payment linking, done) and designed the gate logic: a YOLO26x detector finds people, only the person standing in the gate zone is treated as the one paying, and the gate holds when a second person stands about as close. In staged tests with 3 volunteers (2,130 frames, 38.4 ms per frame on a GTX 1070), a person queueing behind was never held (0 of 422 frames). The face-matching and anti-spoofing tests also showed limits: a face shown on a phone screen was still accepted in 99.2% of frontal frames, which is why the design uses layered liveness checks. These are separate component tests with volunteers in staged scenes, not a full end-to-end system or field data. Built with my team, Anak Jendral, for STACK 2026 (GDGoC ITB), where we reached the semifinal. The test code was written with AI assistance (Claude); I designed the gate logic, and the team ran and reviewed the experiments.',
    tags: ['UI/UX', 'User Flow', 'Figma', 'Gate Logic', 'System Design', 'Computer Vision'],
    link: { href: 'https://www.figma.com/design/dHuULiArA5vPHy9gXBG3Pq/Untitled?node-id=1001-2', label: 'View in Figma' },
    link2: { href: 'https://github.com/achmadfaishal/commuter-face-prototype', label: 'View code on GitHub' },
    extra: {
      title: 'Gate zone test results',
      sub: 'Semifinal prototype · staged scenes with volunteers',
      img: 'assets/img/commuter-face-gate.webp',
      alt: 'Gate zone test results: 0 of 422 frames wrongly held while a second person queued behind the target',
    },
  },
  'sertifikat-30-juz': {
    cat: 'Achievement',
    title: "Hafidz Al-Qur'an 30 Juz",
    img: 'assets/img/sertifikat-30-juz.webp',
    alt: "Certificate of Achmad Faishal's 30 juz Qur'an memorization from SMA IT Al Irsyad Al Islamiyyah Purwokerto, with the Mumtaz distinction",
    desc: "Awarded by SMA Islam Teladan Al Irsyad Al Islamiyyah Purwokerto for completing the memorization of the entire Qur'an, all 30 juz (juz 1–30), on 15 Jumada al-Akhirah 1447 AH / December 6, 2025, with the Mumtaz (excellent) distinction.",
    tags: ['30 Juz', 'Mumtaz distinction', '2025'],
  },
};

/* ---------- Theme switch (light / dark, remembered per visitor) ---------- */
const themeButtons = document.querySelectorAll('[data-theme-set]');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const currentTheme = () => document.documentElement.dataset.theme || (systemDark.matches ? 'dark' : 'light');
const syncThemeUI = () => {
  const t = currentTheme();
  themeButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themeSet === t)));
  themeMeta.setAttribute('content', t === 'dark' ? '#121211' : '#F4F1EA');
};
themeButtons.forEach((b) => b.addEventListener('click', () => {
  document.documentElement.dataset.theme = b.dataset.themeSet;
  try { localStorage.setItem('theme', b.dataset.themeSet); } catch (e) { /* storage unavailable */ }
  syncThemeUI();
}));
systemDark.addEventListener('change', syncThemeUI);
syncThemeUI();

/* ---------- Year ---------- */
document.querySelectorAll('.js-year').forEach((el) => { el.textContent = new Date().getFullYear(); });

/* ---------- Nav: scrolled state + mobile menu ---------- */
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav__toggle');
const links = document.getElementById('nav-links');

const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const setMenu = (open) => {
  links.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  toggle.querySelector('use').setAttribute('href', open ? '#i-x' : '#i-menu');
};
toggle.addEventListener('click', () => setMenu(!links.classList.contains('is-open')));
links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', (e) => {
  if (links.classList.contains('is-open') && !e.target.closest('.nav')) setMenu(false);
});
window.matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && links.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
});

/* ---------- Active nav link on scroll ---------- */
const navAnchors = [...links.querySelectorAll('a')];
const sections = navAnchors.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navAnchors.forEach((a) => {
      const active = a.getAttribute('href') === `#${entry.target.id}`;
      a.classList.toggle('is-active', active);
      if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach((s) => spy.observe(s));

/* ---------- Reveal on scroll (staggered) ---------- */
const revealEls = document.querySelectorAll('.reveal');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((entry, i) => {
      entry.target.style.transitionDelay = `${Math.min(i, 4) * 50}ms`;
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
}

/* ---------- Count-up stats ---------- */
if (!reduceMotion) {
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const start = performance.now();
    const dur = 1200;
    el.textContent = '0';
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(Number(el.dataset.decimals || 0));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/* ---------- Work filters ---------- */
const chips = document.querySelectorAll('.filters .chip');
const works = document.querySelectorAll('.work');
chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach((c) => {
      const on = c === chip;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    works.forEach((w) => {
      const show = f === 'all' || w.dataset.cat.split(' ').includes(f);
      w.classList.toggle('is-hidden', !show);
      if (show) w.classList.add('is-visible');
    });
  });
});

/* ---------- Project modal (home page only) ---------- */
const modal = document.getElementById('project-modal');
if (modal) {
  const mImg = modal.querySelector('.modal__img');
  const mCat = modal.querySelector('.modal__cat');
  const mTitle = modal.querySelector('#modal-title');
  const mDesc = modal.querySelector('.modal__desc');
  const mTags = modal.querySelector('.modal__tags');
  const mLink = modal.querySelector('.modal__link');
  const mLink2 = modal.querySelector('.modal__link--alt');
  const mCert = modal.querySelector('.modal__cert:not(.modal__extra)');
  const mExtra = modal.querySelector('.modal__extra');
  let opener = null;

  document.querySelectorAll('[data-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PROJECTS[btn.dataset.project];
      if (!p) return;
      opener = btn;
      mImg.src = p.img;
      mImg.alt = p.alt;
      mCat.textContent = p.cat;
      mTitle.textContent = p.title;
      mDesc.textContent = p.desc;
      mTags.replaceChildren(...p.tags.map((t) => Object.assign(document.createElement('li'), { textContent: t })));
      if (p.extra) {
        mExtra.hidden = false;
        mExtra.querySelector('.modal__extra-title').textContent = p.extra.title;
        mExtra.querySelector('.modal__extra-sub').textContent = p.extra.sub;
        const ei = mExtra.querySelector('.modal__extra-img');
        ei.src = p.extra.img;
        ei.alt = p.extra.alt;
      } else {
        mExtra.hidden = true;
      }
      if (p.cert) {
        mCert.hidden = false;
        mCert.querySelector('.modal__cert-title').textContent = p.cert.title;
        mCert.querySelector('.modal__cert-sub').textContent = p.cert.sub;
        mCert.querySelector('.modal__cert-link').href = p.cert.img;
        const ci = mCert.querySelector('img');
        ci.src = p.cert.img;
        ci.alt = p.cert.alt;
      } else {
        mCert.hidden = true;
      }
      if (p.link) {
        mLink.hidden = false;
        mLink.href = p.link.href;
        mLink.innerHTML = `${p.link.label} <svg aria-hidden="true"><use href="#i-external"/></svg>`;
      } else {
        mLink.hidden = true;
      }
      if (p.link2) {
        mLink2.hidden = false;
        mLink2.href = p.link2.href;
        mLink2.innerHTML = `${p.link2.label} <svg aria-hidden="true"><use href="#i-external"/></svg>`;
      } else {
        mLink2.hidden = true;
      }
      modal.showModal();
      document.body.style.overflow = 'hidden';
    });
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.closest('[data-close]')) modal.close();
  });
  modal.addEventListener('close', () => {
    document.body.style.overflow = '';
    if (opener) opener.focus();
  });
}
