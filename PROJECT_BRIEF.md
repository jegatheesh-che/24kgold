# 24 KT Gold Appraisal Training Institute — Project Brief (Single Source of Truth)

> Saved before build to keep every future page, section, and update consistent.
> **Status:** Building `index.html` (first page) — color palette, gold gradient, and loader reference locked.

---

## 1. Brand Identity
- **Institute Name:** 24 KT Gold Appraisal Training Institute *(confirm `24 KT` vs `24KT` display preference)*
- **Established:** 2009 (`ESTD 2009` on official crest)
- **Tagline / Motto:** Trust • Technique • Training *(Crest ribbon: `VALUE OF GOLD`)*
- **Color Palette (LOCKED — Minimal Bright Editorial Theme):**
  - **Alabaster Paper:** `#F5F2EC` (minimal opening canvas, hero side columns, calm editorial bands)
  - **Warm Sandstone:** `#D2C4B3` → `#BFAE99` (center hero showcase column)
  - **Crisp White:** `#FFFFFF` (stats, interactive pillar cards, founder, enquiry bands)
  - **Royal Burgundy:** `#6D011A` (signature course band, footer, primary accents, display emphasis, solid image reveal curtains)
  - **Espresso Pill / Ink:** `#161112` (floating capsule navbar, crisp readable body text)
  - **WhatsApp Brand Green:** `#25D366` (round floating chat button)
  - **Brushed Gold Foil Gradient:** `linear-gradient(135deg, #8D5F14 0%, #C89630 28%, #ECD07B 52%, #B68221 78%, #7F5610 100%)`
- **Opening, Navbar & Motion (`sebastianfritze.com` + `CONCEPT & MOOD` + Floating Pill):**
  - **Ultra-minimal Opening:** Pure `#F5F2EC` canvas with **ONLY Thirukkural 267** (zero crest, zero ring, zero English paragraph, zero glow) + peeking bottom strip -> one scroll glides into the 3-column Hero
  - **Floating Capsule Pill Navbar:** Dark pill, white circular crest, gliding link indicator, `EN | த` toggle, white pill `Enquire Now` CTA
  - **GSAP + ScrollTrigger:** Interactive "Who We Are" animations, scrubbed ornament parallax, and **steady linear (`1.05s`) solid color down-to-top curtain reveal** on every image
- **Typography (Self-hosted `.woff2` in `fonts/`):**
  - Display Serif: `Playfair Display` (SIL OFL — matches client `PLAYFAIR` reference)
  - Body / UI Sans: `Poppins` (SIL OFL — commercial-safe geometric twin to *Etna Sans Serif*, which is personal-use-only; swap inside `css/fonts.css` if a commercial Etna license is purchased)
  - Tamil: `Noto Serif Tamil` + `Noto Sans Tamil`
- **Multi-Page Site Architecture (`index.html`, `about.html`, `course.html`, `contact.html`, `404.html`):**
  - Navbar links cleanly to dedicated pages (**About**, **Course**, **Contact** + Crest -> `index.html` + `EN | த` + **Enquire Now** -> `contact.html`), with no separate Gallery page (`index.html` and `course.html` showcase classroom/batch photos directly).
  - `about.html`: Editorial bio (`HELLO, I'M JOHN ANTONY`), classroom & founder portraits, Vision & Mission, full Track Record ledger (EDII 2026, VVS 2025+, 19 yrs TNSC Bank).
  - `course.html`: Full-bleed editorial course showcase (`appraisal`), tools, eligibility, classroom trio, and complete **01–08 Core Coverage** syllabus grid.
  - `contact.html`: Arched contact card + WhatsApp-wired enquiry form (`+91 9944773929`) + switchable Chennai OpenStreetMap/Google Maps location card (**Kolathur Office** vs **Villivakkam Training Venue**).
- **Languages:** Bilingual intent — English & Tamil *(confirm whether to include an EN/TA toggle)*
- **Loading / Intro Screen Quote (Client-requested):**
  ```text
  சுடச்சுடரும் பொன்போல் ஒளிவிடும் துன்பம்
  சுடச்சுட நோற்கிற் பவர்க்கு.
  (திருக்குறள் - 267)
  ```
  *(Note: Classical text uses `துன்பஞ்`; modern Tamil commonly writes `துன்பம்`. Confirm which spelling client prefers. English meaning: Like gold shining brighter the more it is heated in fire, hardship makes those who endure it shine brighter.)*

---

## 2. Vision & Mission
- **Vision:** To be the premier gold appraisal training center in South India, empowering individuals with accurate, ethical, and industry-standard valuation skills under our core motto: **Trust • Technique • Training**.
- **Mission:** To provide hands-on, practical training that equips aspiring professionals with the confidence and technical expertise to accurately assess the **Value of Gold** and build rewarding careers in banking, finance, and the jewelry sector.

---

## 3. Founder & Lead Trainer
- **Name:** `A. John Antony Ramesh` *(confirm official spelling: `Antony` from contact/founder sheet vs `Anthony` on flyers)*
- **Qualifications:** `B.Com., M.Sc.(Psy)`
- **Headline Stat (from flyers/draft):** 23+ years of experience; 1,000+ gold appraisers trained across cooperative, government, and private institutions.
- **Experience Details (client-provided):**
  - Jewel Appraiser Course Trainer — **Virat Vishwakarma Sevalaya** *(spelling in client note: `Virat Viswakarma Sevolaya`)* — 2025 onwards
  - Jewel Appraiser Course Trainer — **EDII (Entrepreneurship Development and Innovation Institute)** — 2026
  - **19 years of experience in Banking (TNSC BANK):**
    - Vigilance Team — 9 years
    - Branch experience (issuing jewel loans) — 10 years
  - Specialist in purity testing and identifying spurious (fake) jewels

*(To clarify: confirm how 19 years TNSC Bank + 23+ years total + ESTD 2009 align so timeline wording is accurate.)*

---

## 4. Core Course & Syllabus
- **Course:** Gold Jewelry Appraisal Training Class (3-Day Intensive Workshop) / தங்க நகை மதிப்பீடு பயிற்சி வகுப்பு
- **Upcoming Batch (from flyers/draft):** January 07, 08, and 09, 2027 | 10:00 AM – 5:00 PM | Villivakkam, Chennai
- **Career Pathways:** Cooperative Banks, Public Sector Banks, Pawnshops, and Private Finance Companies
- **Eligibility:** Age 18+ | Education: 10th standard & above
- **Required Documents:**
  - Copy of Aadhaar Card
  - Educational Qualification Certificate (10th pass or above)
  - 2 Passport-size photographs
- **Course Coverage (8 Core Topics — client-provided):**
  1. Gold Jewels Wastage
  2. Rubbing Practice
  3. Karat Identification & Acid Testing
  4. Precious & Base Metal Identification (Practicals)
  5. Electroplating & Fake Jewellery Identification
  6. Basic Metallurgy of Gold
  7. Risk Involved in Uncommon Items
  8. Gross Weight & Net Weight Calculation
- **Tools Mentioned:** Touchstones, precision weighing scales, microscopes, testing salts

---

## 5. Contact Details & WhatsApp Integration
- **Phone / WhatsApp:** `+91 9944773929` (`https://wa.me/919944773929`)
- **Primary Email:** `24ktinstitute@gmail.com`
- **Secondary Email:** `johnjeyam@yahoo.com` *(confirm whether to keep private or display publicly)*
- **Address (Contact/Founder Sheet):**
  `17/85, Nehru Street, Venkateshwara Nagar, Kolathur, Chennai - 600099`
- **Training Venue (Flyers/Draft):** `Villivakkam, Chennai` *(confirm difference between Office Address in Kolathur vs Training Venue in Villivakkam)*
- **WhatsApp Integration Required:**
  - Floating WhatsApp chat button (`+91 9944773929`) across all pages
  - Quick Enquiry / Contact Form (`Name`, `Phone Number`, `Age`, `Qualification`, optional message) that formats the submitted details into a pre-filled WhatsApp message to `9944773929`
- **Social Links Needed (not yet provided):** YouTube, Instagram, Facebook, Google Business Profile / Reviews link, exact Google Maps embed link

---

## 6. Reference Site Analysis (`www.rohinigoldacademy.com`)
- **Pages:** Home, About, Course, Gallery, Contact
- **Style:** White background, charcoal top bar/footer, muted gold accent (`#B78D65`), Bootstrap template look (`Teko` + `Open Sans`)
- **What Works Well:** Real classroom/certificate photos, strong Google/Justdial review proof (4.9★ / 268 reviews), simple 5-page structure
- **Weak Spots to Beat on 24KT Site:**
  - Reference hero is just raw photos with **no headline, batch info, or CTA**
  - Homepage lacks **stats, syllabus/coverage cards, gallery preview, and quick enquiry form**
  - **No WhatsApp button**, no WhatsApp form integration, no Tamil toggle, no branded loading screen
  - Template bugs (placeholder `tel:+0123456789` / `mailto:info@example.com`, broken `Course` link on Contact page, 404 images, Maps API error, stray `-->` comment, mismatched architecture icons, typos)
  - Reviews use free Elfsight watermark badge and blurry Justdial screenshot marquee

---

## 7. Assets Inventory Summary (`assets/` — 28 files, 23 unique)
- **Clean Logo:** `24K Gold Appraisal Institute Crest.png` (transparent PNG, `1254×1254`, zero typos — use this, NOT crops from posters)
- **Jewelry Cutouts (`G1.png`–`G11.png`):** Transparent PNGs (`2304×1728`, 4.7–6.8 MB each — optimize to WebP before build).
  - Cleanest uncropped: `G2`, `G7`, `G8`, `G9`, `G11`
  - Slightly edge-cropped: `G1`, `G3`, `G4`, `G5`, `G10` (white-gold diamond set)
  - **Artifact to fix/skip:** `G6.png` has **3 earrings** instead of 2
- **Founder Headshot:** `WhatsApp Image 2026-12-18 at 8.29.37 PM.jpeg` (solid white background — confirm it is A. John Antony Ramesh)
- **Training & Batch Photos (7 usable, 1 CCTV screenshot):**
  - Practical demo: `8.27.07 PM (1).jpeg`
  - Classroom theory: `8.27.07 PM.jpeg`, `8.27.08 PM.jpeg`, `8.27.12 PM (2).jpeg`, `8.27.13 PM.jpeg`
  - Group photos: `8.27.12 PM.jpeg`, `8.27.12 PM (1).jpeg` *(contain Virat Vishwakarma Sevalaya banner with partner's contacts — do not mix up with 24KT contacts)*
  - Skip/small only: `8.27.13 PM (2).jpeg` (`Camera 03` CCTV watermark)
- **Reference Flyers Only (do not embed directly):** `7.38.48 PM.jpeg` (Tamil) & `7.38.49 PM.jpeg` (English) — have Gemini watermarks and crest typos
- **Optimized Web Assets (`images/` — ~1.9 MB total, originals in `assets/` untouched):**
  - `crest.webp` (800×791 transparent), `favicon.png` (128×128)
  - `jewelry-temple-haram.webp` (`G2`), `jewelry-kundan-set.webp` (`G3`), `jewelry-beaded-bangles.webp` (`G7`), `jewelry-plain-bangles.webp` (`G8`), `jewelry-assorted-kadas.webp` (`G9`), `jewelry-diamond-set.webp` (`G10`), `jewelry-gold-chains.webp` (`G11`)
  - `founder.webp` (893×900)
  - `training-practical.webp`, `training-theory-1.webp`..`4.webp`, `batch-group-1.webp`, `batch-group-2.webp`
