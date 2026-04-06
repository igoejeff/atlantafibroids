# Atlanta Medical Clinic — UFE Specialty Website

## Project Overview
A 10-page patient acquisition website for Atlanta Medical Clinic, specializing in **Uterine Fibroid Embolization (UFE)** — a non-surgical fibroid treatment. Designed to rank #1 for fibroid-related searches and convert visitors to booked consultations.

**Clinic:** Atlanta Medical Clinic  
**Specialist:** Dr. P. Tareyl Barton, MD, PharmD  
**Phone:** 404.609.0870  
**Address:** 197 14th St NW, Ste 300, Atlanta, GA 30318

---

## ✅ Completed Features

### Core Pages (10 HTML files)
| File | Title |
|------|-------|
| `index.html` | Homepage — hero, trust bar, symptoms, insurance, doctor bio, CTAs |
| `symptoms.html` | Fibroid Symptoms — 9 detailed symptoms with self-assessment checklist |
| `fibroids.html` | About Fibroids — causes, types, diagnosis |
| `ufe-procedure.html` | UFE Procedure — step-by-step guide, recovery timeline |
| `benefits.html` | UFE vs. Hysterectomy vs. Myomectomy comparison table |
| `about.html` | Meet Dr. Barton — full bio, credentials, philosophy |
| `stories.html` | Patient Stories — 4 detailed cases, stats bar, testimonials |
| `resources.html` | Free Guides — PDF form, articles, FAQs |
| `faq.html` | FAQ — accordion, insurance, fertility, recovery answers |
| `contact.html` | Schedule — UFE Candidacy Quiz, contact form, location info |

### Key Homepage Sections
1. **Hero** — Full-bleed photo, "Call Now to Schedule" CTA, quick self-check card
2. **Trust Bar** — Board-certified, 500+ procedures, insurance, phone
3. **Credibility Strip** — Mercer University, Cornell University, Atlanta Medical Clinic, Board-Certified
4. **Symptoms Teaser** — 420px full-width photo banner + 9 symptom chips (3-col grid)
5. **Why UFE** — 6 benefit items + testimonial card
6. **How It Works** — 4-step process cards
7. **Life Before vs. After UFE** — Split comparison card (dark red / dark green)
8. **Insurance Confidence** — Medicare/Medicaid, Private Insurers, We Verify cards + CTA strip
9. **Quick Self-Assessment** — 9 symptom options, instant result reveal
10. **Full-Width Photo Break** — Motivational quote overlay
11. **Doctor Trust Section** — Dr. Barton photo, bio, credentials, CTAs
12. **Mini Testimonials** — 3 patient quotes
13. **Conversion CTA** — 3-button CTA banner
14. **Quick Links** — 4 icon cards to key pages

### Site-Wide Features
- **Sticky Mobile Call Bar** — Fixed bottom bar on mobile (Call Now + Book Online)
- **Non-blocking Font Awesome** — All pages use `media="print" onload="this.media='all'"` pattern
- **Scroll-reveal animations** — `.reveal` class triggers fade-up via IntersectionObserver
- **Lazy-load fade-in** — `loading="lazy"` images fade in via CSS + JS observer
- **Responsive layout** — Single column at ≤768px, optimized for ≤480px phones
- **Header + Footer** — Injected via `js/components.js` (IIFE, shared across all pages)
- **FAQ Accordion** — Keyboard-accessible, opens one at a time
- **UFE Candidacy Quiz** — Multi-step quiz on contact.html
- **Symptom Self-Check** — Homepage interactive checker, reveals CTA at 3+ selections

### Doctor Information (Real Data)
- **Dr. P. Tareyl Barton, MD, PharmD**
- Raised in Peach County, middle Georgia
- MD — Mercer University School of Medicine
- PharmD — Mercer University Southern School of Pharmacy
- Trained: Family Medicine & GYN/OB
- Fellowship: Maternal-Fetal Medicine — Cornell University, NYC
- Research: Inflammatory markers, interleukins
- Photo: `images/dr-barton.jpg`

---

## 🚀 Performance Optimizations (Latest)

### Image Loading Strategy
| Image | Strategy | Reason |
|-------|----------|--------|
| `hero-consultation.jpg` (index) | `fetchpriority="high"` + `<link rel="preload">` | LCP hero image |
| `women-thriving.jpg` (stories) | `fetchpriority="high"` + `<link rel="preload">` | Top-of-page on stories.html |
| `dr-barton.jpg` (about) | `fetchpriority="high"` + `<link rel="preload">` | First visible on about.html |
| All other images | `loading="lazy"` + `decoding="async"` | Deferred until viewport entry |
| Large PNGs (woman-pelvic-pain*.jpg) | Replaced with `woman-fatigue-couch.jpg` | 2MB → 562KB (73% savings) |

### CSS/JS Performance
- Font Awesome loaded non-blocking on **all 10 pages**
- `cdn.jsdelivr.net` DNS preconnect on all pages
- Lazy-load fade-in: CSS `opacity:0 → 1` transition triggered by `.loaded` class
- `@media (prefers-reduced-motion: reduce)` — disables transitions for accessibility
- Hero images explicitly exempt from opacity fade: `.hero-photo-bg img { opacity:1 !important }`
- Print stylesheet: hides navigation elements, ensures images are visible

### Image File Sizes
| File | Size |
|------|------|
| logo.png | 5.6 KB |
| hero-consultation.jpg | 130 KB ✅ |
| women-thriving.jpg | 178 KB ✅ |
| dr-barton.jpg | 248 KB ✅ |
| patient-maria/tamara/denise.jpg | ~165 KB each ✅ |
| doctor-mri.jpg | 271 KB ✅ |
| woman-fatigue-couch.jpg | 562 KB ⚠️ (can reduce further) |

---

## 📁 File Structure

```
index.html            — Homepage (primary landing page)
symptoms.html         — Fibroid symptoms
fibroids.html         — What are fibroids?
ufe-procedure.html    — How UFE works
benefits.html         — UFE vs. surgery comparison
about.html            — Dr. Barton bio
stories.html          — Patient testimonials
resources.html        — Free guides & articles
faq.html              — Frequently asked questions
contact.html          — Schedule & quiz

css/
  style.css           — Main stylesheet (1060+ lines)
  icons.css           — Icon system helpers

js/
  components.js       — Header/footer injection, mobile call bar
  main.js             — FAQ accordion, quiz, scroll-reveal, lazy-load fade-in

images/
  logo.png            — Clinic logo
  hero-consultation.jpg
  women-thriving.jpg
  dr-barton.jpg       — Real doctor photo
  patient-maria/tamara/denise.jpg
  procedure-room.jpg
  patient-prep.jpg
  doctor-mri.jpg
  ultrasound-exam.jpg
  clinic-interior.jpg
  woman-running.jpg
  doctor-patient-tablet.jpg
  woman-fatigue-couch.jpg — Symptoms banner (replaces 2MB PNGs)
```

---

## ⚠️ Items Needing Client Input

1. **Video testimonials** — Placeholder section in `stories.html` (awaiting video files)
2. **Hospital affiliation** — Affiliated hospital name/address on `contact.html` (marked for client)
3. **Google Reviews widget** — Needs Google Business Profile ID
4. **Staff photos** — "Coming Soon" sections if additional team members are added
5. **Insurance verification link** — "Verify My Insurance" button on homepage links to `contact.html`
6. **Further image compression** — `woman-fatigue-couch.jpg` (562 KB) could be compressed to ~150 KB using Squoosh.app

---

## 🔗 Navigation Entry Points

| URL | Description |
|-----|-------------|
| `index.html` | Main landing page |
| `symptoms.html` | Symptom education |
| `fibroids.html` | Fibroid education |
| `ufe-procedure.html` | Procedure details |
| `benefits.html` | Treatment comparison |
| `about.html` | Doctor bio |
| `stories.html` | Patient stories |
| `resources.html` | Free guides |
| `faq.html` | FAQ |
| `contact.html` | Schedule / Quiz |
| `contact.html#quiz` | UFE Candidacy Quiz (direct anchor) |

---

## 📋 Recommended Next Steps

1. **Compress `woman-fatigue-couch.jpg`** from 562 KB to ~150 KB using [Squoosh.app](https://squoosh.app) (select MozJPEG, quality 75, max 1200px wide) — expected 3-4s load time reduction on mobile
2. **Add Google Reviews widget** — Embed real reviews from Google Business Profile
3. **Add FAQ JSON-LD schema** — Rich snippets for Google search results
4. **Install live chat / SMS widget** — Tidio or Podium for real-time lead capture
5. **Create a "Second Opinion" landing page** — Target women advised to have hysterectomy
6. **Publish SEO blog posts** — 3-5 posts on long-tail fibroid keywords
7. **Add tracking** — Google Analytics 4, Google Tag Manager, call tracking (CallRail)
8. **Verify phone number** — Confirm 404.609.0870 is live and call-tracking enabled
