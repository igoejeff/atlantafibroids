/* ============================================================
   UFE Medical Practice – Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ── Mobile nav toggle ───────────────────────────────────────
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
  }

  // ── Active nav link ─────────────────────────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ── Smooth scroll for in-page anchors ───────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── FAQ Accordion ────────────────────────────────────────────
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', function () {
      const item = this.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
      // Toggle clicked
      if (!isOpen) item.classList.add('open');
    });
  });

  // ── Symptom Checklist counter ────────────────────────────────
  const checklistItems = document.querySelectorAll('.checklist li');
  const checklistResult = document.getElementById('checklist-result');
  if (checklistItems.length && checklistResult) {
    checklistItems.forEach(item => {
      const cb = item.querySelector('input[type="checkbox"]');
      item.addEventListener('click', function () {
        cb.checked = !cb.checked;
        item.classList.toggle('checked', cb.checked);
        updateChecklistCount();
      });
      cb.addEventListener('click', function (e) {
        e.stopPropagation();
        item.classList.toggle('checked', cb.checked);
        updateChecklistCount();
      });
    });
    function updateChecklistCount() {
      const count = document.querySelectorAll('.checklist li.checked').length;
      const countEl = document.getElementById('checked-count');
      if (countEl) countEl.textContent = count;
      if (count >= 3) {
        checklistResult.style.display = 'block';
        checklistResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        checklistResult.style.display = 'none';
      }
    }
  }

  // ── UFE Candidacy Quiz ───────────────────────────────────────
  const quiz = document.getElementById('ufe-quiz');
  if (quiz) {
    const steps    = quiz.querySelectorAll('.quiz-step');
    const progress = quiz.querySelector('.quiz-progress-bar');
    const result   = quiz.querySelector('.quiz-result');
    const prevBtn  = quiz.querySelector('.quiz-prev');
    const nextBtn  = quiz.querySelector('.quiz-next');
    const submitBtn = quiz.querySelector('.quiz-submit');
    let current = 0;
    const answers = {};

    function showStep(n) {
      steps.forEach((s, i) => s.classList.toggle('active', i === n));
      if (progress) progress.style.width = ((n + 1) / steps.length * 100) + '%';
      if (prevBtn) prevBtn.style.display = n === 0 ? 'none' : 'inline-flex';
      if (nextBtn) nextBtn.style.display = n === steps.length - 1 ? 'none' : 'inline-flex';
      if (submitBtn) submitBtn.style.display = n === steps.length - 1 ? 'inline-flex' : 'none';
    }

    function getSelected(step) {
      const options = step.querySelectorAll('.quiz-option');
      const selected = step.querySelector('.quiz-option.selected');
      return selected ? selected.dataset.value : null;
    }

    quiz.querySelectorAll('.quiz-option').forEach(opt => {
      opt.addEventListener('click', function () {
        const stepEl = this.closest('.quiz-step');
        stepEl.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
        this.classList.add('selected');
        const stepIdx = Array.from(steps).indexOf(stepEl);
        answers[stepIdx] = this.dataset.value;
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (current < steps.length - 1) { current++; showStep(current); }
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (current > 0) { current--; showStep(current); }
      });
    }

    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        const stepsContainer = quiz.querySelector('.quiz-steps-wrap');
        const progressBar    = quiz.querySelector('.quiz-progress');
        const navBar         = quiz.querySelector('.quiz-nav');
        if (stepsContainer) stepsContainer.style.display = 'none';
        if (progressBar)    progressBar.style.display = 'none';
        if (navBar)         navBar.style.display = 'none';
        if (result) { result.classList.add('show'); result.style.display = 'block'; }
      });
    }

    showStep(0);
  }

  // ── Floating CTA show/hide on scroll ─────────────────────────
  const floatCta = document.querySelector('.float-cta');
  if (floatCta) {
    window.addEventListener('scroll', function () {
      floatCta.style.display = window.scrollY > 300 ? 'flex' : 'none';
    }, { passive: true });
  }

  // ── Simple contact form toast ─────────────────────────────────
  document.querySelectorAll('.contact-form').forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      showToast('Thank you! We\'ll contact you within 24 hours to confirm your consultation.');
      form.reset();
    });
  });

  // ── Resource PDF form ─────────────────────────────────────────
  const resourceForm = document.getElementById('resource-form');
  if (resourceForm) {
    resourceForm.addEventListener('submit', function (e) {
      e.preventDefault();
      document.getElementById('resource-form-wrap').style.display = 'none';
      document.getElementById('resource-success').style.display = 'block';
    });
  }

  // ── Toast notification ────────────────────────────────────────
  function showToast(msg) {
    let toast = document.getElementById('site-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'site-toast';
      toast.style.cssText = `
        position:fixed; bottom:90px; left:50%; transform:translateX(-50%);
        background:#1f2937; color:#fff; padding:14px 24px; border-radius:12px;
        font-size:.95rem; font-weight:500; z-index:9999; max-width:420px;
        text-align:center; box-shadow:0 8px 32px rgba(0,0,0,.25);
        animation: fadeIn .3s ease;
      `;
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.display = 'block';
    setTimeout(() => { toast.style.display = 'none'; }, 5000);
  }

  // ── Lazy-load image fade-in ───────────────────────────────────
  // Adds 'loaded' class to lazy images once they finish loading,
  // triggering the CSS opacity transition defined in style.css
  if ('IntersectionObserver' in window) {
    const lazyImgs = document.querySelectorAll('img[loading="lazy"]');
    lazyImgs.forEach(img => {
      if (img.complete) {
        img.classList.add('loaded');
      } else {
        img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
        img.addEventListener('error', () => img.classList.add('loaded'), { once: true }); // ensure visible on error
      }
    });
  }

  // ── Scroll-reveal animation ───────────────────────────────────
  if ('IntersectionObserver' in window) {
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'none';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity .6s ease, transform .6s ease';
      observer.observe(el);
    });
  }

  // ── Fibroid anatomy callout reveal ───────────────────────────
  if ('IntersectionObserver' in window) {
    const callouts = document.querySelectorAll('.anatomy-callout');
    if (callouts.length) {
      const calloutObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Stagger each callout
            callouts.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 160);
            });
            calloutObs.disconnect();
          }
        });
      }, { threshold: 0.2 });
      calloutObs.observe(document.getElementById('fibroid-anatomy') || callouts[0]);
    }
  }

  // ── Symptom Quiz (homepage inline) ───────────────────────────
  const symptomQuiz = document.getElementById('symptom-quiz');
  if (symptomQuiz) {
    const options = symptomQuiz.querySelectorAll('.sq-option');
    const counter = document.getElementById('sq-counter');
    const sqResult = document.getElementById('sq-result');
    let sqCount = 0;
    options.forEach(opt => {
      opt.addEventListener('click', function () {
        this.classList.toggle('selected');
        sqCount = symptomQuiz.querySelectorAll('.sq-option.selected').length;
        if (counter) counter.textContent = sqCount;
        if (sqResult) sqResult.style.display = sqCount >= 3 ? 'block' : 'none';
      });
    });
  }

});
