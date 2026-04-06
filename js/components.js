/* ============================================================
   Atlanta Medical Clinic – Shared Header & Footer Components
   ============================================================ */

(function () {
  const PHONE      = '404.609.0870';
  const PHONE_RAW  = '4046090870';
  const CLINIC     = 'Atlanta Medical Clinic';
  const SPECIALTY  = 'UFE & Women\'s Health Specialists';
  const CITY       = 'Atlanta, GA';
  const ADDRESS    = '197 14th St NW, Ste 300, Atlanta, GA 30318';
  const EMAIL      = 'info@atlantamedicalclinic.com';

  // ── Header ──────────────────────────────────────────────────
  const headerHTML = `
<header id="site-header">
  <div class="header-top">
    <div class="container">
      <i class="fa-solid fa-phone" style="margin-right:6px"></i> Suffering from fibroid symptoms? Call now: <a href="tel:${PHONE_RAW}">${PHONE}</a> &nbsp;|&nbsp; Same-week consultations available in ${CITY}
    </div>
  </div>
  <div class="header-main">
    <a href="index.html" class="logo" aria-label="Atlanta Medical Clinic – Home">
      <img
        src="images/logo.png"
        alt="Atlanta Medical Clinic Logo"
        style="height:52px; width:auto; display:block;"
      />
    </a>
    <nav class="nav-links" aria-label="Main navigation">
      <a href="about.html">About Us</a>
      <a href="symptoms.html">Symptoms</a>
      <a href="fibroids.html">Fibroids</a>
      <a href="ufe-procedure.html">UFE Procedure</a>
      <a href="benefits.html">UFE vs. Surgery</a>
      <a href="stories.html">Stories</a>
      <a href="faq.html">FAQ</a>
      <a href="contact.html">Contact</a>
    </nav>
    <div class="header-cta">
      <a href="tel:${PHONE_RAW}" class="phone-link">
        <i class="fa-solid fa-phone"></i> ${PHONE}
      </a>
      <a href="contact.html" class="btn btn-accent">Schedule Consultation</a>
    </div>
    <button class="hamburger" aria-label="Toggle mobile menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>
  <nav class="mobile-nav" aria-label="Mobile navigation">
    <div style="padding:8px 16px 16px; border-bottom:1px solid var(--border); margin-bottom:8px">
      <img src="images/logo.png" alt="Atlanta Medical Clinic" style="height:40px; width:auto;" />
    </div>
    <a href="about.html">About Us</a>
    <a href="symptoms.html">Symptoms</a>
    <a href="fibroids.html">About Fibroids</a>
    <a href="ufe-procedure.html">UFE Procedure</a>
    <a href="benefits.html">UFE vs. Surgery</a>
    <a href="stories.html">Patient Stories</a>
    <a href="faq.html">FAQ</a>
    <a href="resources.html">Resources</a>
    <a href="contact.html">Contact</a>
    <a href="tel:${PHONE_RAW}" class="btn btn-outline mt-4"><i class="fa-solid fa-phone"></i> ${PHONE}</a>
    <a href="contact.html" class="btn btn-accent">Schedule Consultation</a>
  </nav>
</header>`;

  // ── Footer ──────────────────────────────────────────────────
  const footerHTML = `
<footer id="site-footer">
  <div class="container">
    <div class="disclaimer">
      <strong>Medical Disclaimer &amp; Results Notice:</strong> The information on this website is for general educational purposes only and does not constitute medical advice, diagnosis, or treatment recommendation. <strong>Individual results may vary.</strong> Patient testimonials and success statistics reflect reported outcomes and are not a guarantee of results for any individual patient. UFE may not be appropriate for everyone — candidacy is determined by a licensed physician following a full clinical evaluation and appropriate imaging. This website and any online tools (including the UFE Candidacy Quiz) do not establish a physician-patient relationship. Always consult a qualified, licensed healthcare provider before making any medical decisions. If you are experiencing a medical emergency, call 911 or go to your nearest emergency room immediately. © 2025 Atlanta Medical Clinic. All rights reserved.
    </div>
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" style="display:inline-block; margin-bottom:16px;">
          <img
            src="images/logo.png"
            alt="Atlanta Medical Clinic"
            style="height:44px; width:auto; filter:brightness(0) invert(1); opacity:.80;"
          />
        </a>
        <p>Compassionate, minimally invasive care for women suffering from uterine fibroids in ${CITY}. Atlanta's premier UFE specialists since 2003, dedicated to preserving your uterus and restoring your quality of life — without surgery.</p>
        <div class="footer-contact-item" style="margin-top:8px; font-size:.85rem; color:rgba(255,255,255,.6)"><span class="icon"><i class="fa-solid fa-clock"></i></span>Mon–Fri: 8:00am–5:00pm &nbsp;|&nbsp; Sat–Sun: Closed</div>
        <div class="footer-contact-item"><span class="icon"><i class="fa-solid fa-location-dot"></i></span>${ADDRESS}</div>
        <div class="footer-contact-item"><span class="icon"><i class="fa-solid fa-phone"></i></span><a href="tel:${PHONE_RAW}" style="color:rgba(255,255,255,.85)">${PHONE}</a></div>
        <div class="footer-contact-item"><span class="icon"><i class="fa-solid fa-envelope"></i></span><a href="mailto:${EMAIL}" style="color:rgba(255,255,255,.85)">${EMAIL}</a></div>
      </div>
      <div class="footer-col">
        <h5>Learn About UFE</h5>
        <ul>
          <li><a href="symptoms.html">Fibroid Symptoms</a></li>
          <li><a href="fibroids.html">What Are Fibroids?</a></li>
          <li><a href="ufe-procedure.html">UFE Procedure</a></li>
          <li><a href="benefits.html">UFE vs. Surgery</a></li>
          <li><a href="faq.html">FAQs</a></li>
          <li><a href="resources.html">Resources</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>Our Practice</h5>
        <ul>
          <li><a href="about.html">About Our Doctor</a></li>
          <li><a href="stories.html">Patient Stories</a></li>
          <li><a href="contact.html">Contact Us</a></li>
          <li><a href="contact.html#quiz">UFE Candidacy Quiz</a></li>
          <li><a href="contact.html">Insurance Info</a></li>
          <li><a href="contact.html">Locations</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>Quick Actions</h5>
        <ul>
          <li><a href="contact.html"><i class="fa-solid fa-calendar-check fa-fw"></i> Schedule Consultation</a></li>
          <li><a href="contact.html#quiz"><i class="fa-solid fa-clipboard-list fa-fw"></i> Take Symptom Quiz</a></li>
          <li><a href="resources.html"><i class="fa-solid fa-file-arrow-down fa-fw"></i> Free Fibroid Guide</a></li>
          <li><a href="tel:${PHONE_RAW}"><i class="fa-solid fa-phone fa-fw"></i> Call Now</a></li>
        </ul>
        <div style="margin-top:20px">
          <a href="contact.html" class="btn btn-accent btn-sm">Book Consultation</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2025 ${CLINIC}. All rights reserved.</span>
      <div style="display:flex;gap:16px;flex-wrap:wrap">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="#">Accessibility</a>
        <a href="#">Sitemap</a>
      </div>
    </div>
  </div>
</footer>`;

  // ── Inject ───────────────────────────────────────────────────
  const headerTarget = document.getElementById('header-placeholder');
  const footerTarget = document.getElementById('footer-placeholder');
  if (headerTarget) headerTarget.outerHTML = headerHTML;
  if (footerTarget) footerTarget.outerHTML = footerHTML;

  // ── Sticky Mobile Call Bar ────────────────────────────────────
  const mobileBar = document.createElement('div');
  mobileBar.id = 'mobile-call-bar';
  mobileBar.innerHTML = `
    <a href="tel:${PHONE_RAW}" id="mobile-call-link">
      <i class="fa-solid fa-phone"></i>
      <span>Call Now &mdash; <strong>${PHONE}</strong></span>
    </a>
    <a href="contact.html" id="mobile-book-link">
      <i class="fa-solid fa-calendar-check"></i>
      <span>Book Online</span>
    </a>`;
  document.body.appendChild(mobileBar);

})();
