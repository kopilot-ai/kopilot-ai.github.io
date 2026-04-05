/* ============================================================
   Kopilot – Interaction Layer
   ============================================================ */

(function () {
  'use strict';

  /* --- Scroll Reveal (IntersectionObserver) --- */
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('reveal--visible');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
  }

  /* --- Nav scroll state --- */
  function initNav() {
    const nav = document.querySelector('.nav');
    if (!nav) return;
    const check = () => nav.classList.toggle('nav--scrolled', window.scrollY > 24);
    window.addEventListener('scroll', check, { passive: true });
    check();

    const toggle = nav.querySelector('.nav__mobile-toggle');
    const links = nav.querySelector('.nav__links');
    if (toggle && links) {
      toggle.addEventListener('click', () => {
        links.classList.toggle('nav__links--open');
        const open = links.classList.contains('nav__links--open');
        toggle.setAttribute('aria-expanded', String(open));
      });
    }
  }

  /* --- Terminal typing animation --- */
  function initTerminal() {
    const body = document.querySelector('.terminal__body');
    if (!body) return;
    const raw = body.getAttribute('data-lines');
    if (!raw) return;

    const lines = JSON.parse(raw);
    body.innerHTML = '';
    let lineIndex = 0;

    function typeLine() {
      if (lineIndex >= lines.length) return;
      const { text, cls, delay, typeSpeed } = lines[lineIndex];
      lineIndex++;
      const span = document.createElement('span');
      span.className = 'terminal__line';
      if (cls) span.classList.add('terminal__' + cls);
      body.appendChild(span);

      if (typeSpeed) {
        let charIdx = 0;
        const iv = setInterval(() => {
          if (charIdx < text.length) {
            span.textContent += text[charIdx];
            charIdx++;
            body.scrollTop = body.scrollHeight;
          } else {
            clearInterval(iv);
            span.textContent += '\n';
            setTimeout(typeLine, delay || 100);
          }
        }, typeSpeed);
      } else {
        span.textContent = text + '\n';
        body.scrollTop = body.scrollHeight;
        setTimeout(typeLine, delay || 60);
      }
    }
    setTimeout(typeLine, 800);
  }

  /* --- Code copy button --- */
  function initCopy() {
    document.querySelectorAll('.code-block__copy').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pre = btn.closest('.code-block').querySelector('pre');
        if (!pre) return;
        navigator.clipboard.writeText(pre.textContent).then(() => {
          const orig = btn.textContent;
          btn.textContent = 'Copied!';
          setTimeout(() => (btn.textContent = orig), 1500);
        });
      });
    });
  }

  /* --- Active sidebar link --- */
  function initSidebar() {
    const links = document.querySelectorAll('.sidebar__link');
    const current = window.location.pathname.split('/').pop() || 'index.html';
    links.forEach((a) => {
      const href = a.getAttribute('href').split('/').pop();
      if (href === current) a.classList.add('sidebar__link--active');
    });
  }

  /* --- Smooth anchor scroll --- */
  function initAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* --- Boot --- */
  document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initReveal();
    initTerminal();
    initCopy();
    initSidebar();
    initAnchors();
  });
})();
