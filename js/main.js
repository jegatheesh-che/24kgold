/* ==========================================================================
   24 KT Gold Appraisal Training Institute — GSAP Editorial Motion Engine
   - Ultra-minimal Thirukkural 267 opening -> one-scroll sticky Hero reveal
   - Floating Pill Navbar gliding indicator
   - Interactive GSAP "Who We Are" animations (scrubbed parallax + pillars)
   - Solid-color DOWN → TOP curtain reveal on every image across the site
   - Live EN / த translations, Syllabus Accordion, Lightbox, WhatsApp Form
   ========================================================================== */

(() => {
  "use strict";

  const WA_NUMBER = "919944773929";
  const LANG_KEY = "kt24_lang";

  const I18N = {
    en: {
      nav_home: "Home",
      nav_about: "About",
      nav_course: "Course",
      nav_gallery: "Gallery",
      nav_contact: "Contact",
      nav_cta: "Enquire Now",
      nav_menu: "Menu",
      nav_close: "Close",
      wa_direct: "WhatsApp Direct →",

      teaser_title: "Value of Gold",
      teaser_cta: "Scroll to enter",

      hero_title_a: "VALUE",
      hero_title_b: "OF GOLD",
      hero_crest_note: "Click to view crest",
      hero_kicker: "GOLD APPRAISAL & TRAINING",
      hero_desc:
        "Hands-on 3-day gold purity & valuation training built on 23+ years of real banking and appraisal experience.",
      hero_meta: "Jan 07–09, 2027 · Villivakkam, Chennai",
      hero_cta_primary: "Reserve Seat",
      hero_cta_secondary: "Syllabus",
      hero_right_note:
        "Trust • Technique • Training. Practical classroom sessions using touchstones, precision scales, microscopes, and testing salts — preparing you for banks, pawnshops, and private finance.",

      stat_1_label: "Established",
      stat_1_note: "Legacy of ethical valuation",
      stat_2_label: "Years Experience",
      stat_2_note: "Gold purity & loan appraisal",
      stat_3_label: "Appraisers Trained",
      stat_3_note: "Cooperative, govt & private",
      stat_4_label: "Years in Banking",
      stat_4_note: "TNSC Bank · Vigilance & Branch",

      vision_eyebrow: "Who We Are",
      vision_title: "Precision Built on <em>Trust</em>, Proven in Practice.",
      vision_lead:
        "Established in 2009 in Chennai, 24 KT Gold Appraisal Training Institute turns classroom knowledge into practical, bank-ready skill — under the motto Trust • Technique • Training.",
      vision_k: "Vision",
      vision_t: "South India's Premier Gold Appraisal Center",
      vision_b:
        "To empower individuals with accurate, ethical, and industry-standard valuation skills under our core motto: Trust • Technique • Training.",
      mission_k: "Mission",
      mission_t: "Real Tools. Real Confidence. Real Careers.",
      mission_b:
        "To provide hands-on, practical training that equips aspiring professionals to accurately assess the Value of Gold and build rewarding careers in banking, finance, and the jewellery sector.",

      pillar_1_t: "Trust",
      pillar_1_d:
        "Decades of vigilance and branch jewel-loan integrity guiding every valuation method we teach.",
      pillar_2_t: "Technique",
      pillar_2_d:
        "Rubbing, acid testing, metallurgy, and spurious-jewel detection practiced directly with real tools.",
      pillar_3_t: "Training",
      pillar_3_d:
        "Focused 3-day batches in Villivakkam with clear Tamil & English instruction built for job readiness.",

      spec_eyebrow: "Ornament Study",
      spec_title: "Varieties You Learn to Assess",
      spec_sub:
        "From antique temple harams to everyday chains — understand purity, wastage, and risk.",
      spec_1: "Antique Bangles",
      spec_2: "Plain Gold Bands",
      spec_3: "Assorted Kadas",
      spec_4: "Chains & Links",
      about_tab_1: "Institute",
      about_tab_2: "Vision",
      about_tab_3: "Mission",
      about_bar_left: "Trust · Technique · Training",
      explore_about: "Explore More About Us",
      explore_course: "Explore Full Course & Syllabus",
      explore_founder: "Explore Founder Profile",
      explore_gallery: "Explore Full Gallery",

      course_eyebrow: "3-Day Intensive Workshop",
      course_title: "Gold Jewellery Appraisal <em>Training Class</em>",
      c_card1_k: "Module 01",
      c_card1_t: "Purity & <em>Acid Testing</em>",
      c_card1_d:
        "Guided touchstone rubbing, karat checks (18K–24K), and base metal identification practiced directly with real tools.",
      c_card2_k: "Module 02",
      c_card2_t: "Fake & <em>Plating Detection</em>",
      c_card2_d:
        "Spot electroplating, hollow risks, wax-filled pieces, and modern spurious ornaments before approving value.",
      c_card3_k: "Module 03",
      c_card3_t: "Bank Loan <em>Valuation</em>",
      c_card3_d:
        "Simple, accurate gross weight, wastage deductions, net gold weight, and 75% loan-to-value math for banks and pawnshops.",

      founder_cap: "<strong>A. John Antony Ramesh</strong>B.Com., M.Sc.(Psy) · Chennai",
      founder_stamp_a: "23+ /",
      founder_stamp_b: "2009",
      founder_heading: "THE FOUNDER",
      founder_sub: "A. John Antony Ramesh · 19 Years in TNSC Bank",
      founder_p1:
        "With over 23 years of hands-on valuation mastery—including 19 years inside TNSC Bank across 9 years in the Vigilance Team and 10 years issuing branch jewel loans—A. John Antony Ramesh founded 24 KT Institute in 2009 to pass on real-world purity testing and spurious-jewel detection.",
      founder_p2:
        "Today he actively leads hands-on appraiser cohorts for Virat Vishwakarma Sevalaya (2025 onwards) and EDII (Entrepreneurship Development and Innovation Institute, 2026), having trained more than 1,000 appraisers across cooperative, government, and private financial institutions.",

      career_eyebrow: "Career Pathways",
      career_title: "Built for Real <em>Employment</em>",
      career_1_t: "Cooperative Banks",
      career_1_d: "Jewel loan verification & branch appraiser positions.",
      career_2_t: "Public Sector Banks",
      career_2_d: "Prepared for bank empanelment and valuation standards.",
      career_3_t: "Pawnshops",
      career_3_d: "Confident purity checks, deductions, and daily valuation.",
      career_4_t: "Private Finance",
      career_4_d: "Ready for gold-loan NBFCs and private financial institutions.",

      gal_eyebrow: "Inside the Classroom",
      gal_title: "Real Training. Real Batches.",
      gal_sub: "Click any photograph to view full size.",
      gal_1: "Hands-on touchstone & testing tray demonstration",
      gal_2: "Classroom theory — wastage & purity math",
      gal_3: "VVS 10th Batch — LTV & loan valuation class",
      gal_4: "Batch graduates with course booklets",
      gal_5: "Completed training batch with faculty",
      gal_edii_1: "EDII-TN Gold Appraiser Cohort",
      gal_edii_2: "EDII-TN Workshop Batch — Chennai",
      kural_eyebrow: "Thirukkural · 267",
      kural_cite: "— திருக்குறள் 267 · Thiruvalluvar",
      kural_meaning:
        "Like pure gold that shines brighter the more it is refined in fire, disciplined practice turns skill into lasting brilliance.",
      edii_eyebrow: "Institutional Training · 2026",
      edii_title: "EDII-TN <em>Gold Appraiser Programme</em>",
      edii_desc:
        "A. John Antony Ramesh serves as Jewel Appraiser Course Trainer for EDII (Entrepreneurship Development and Innovation Institute, Tamil Nadu), equipping cohorts with practical purity testing and bank-grade valuation skills.",
      edii_card1_tag: "01 · Programme Briefing",
      edii_card1_t: "Gold Appraiser Training Programme",
      edii_card1_d:
        "A. John Antony Ramesh addressing the EDII-TN தங்க நகை மதிப்பீட்டாளர் (Gold Appraiser) training session.",
      edii_card2_tag: "02 · Cohort Session",
      edii_card2_t: "EDII-TN Certified Batch",
      edii_card2_d:
        "2026 EDII-TN Gold Appraiser cohort gathered with lead trainer A. John Antony Ramesh.",
      edii_card3_tag: "03 · Batch Graduation",
      edii_card3_t: "Hands-On Appraisal Graduates",
      edii_card3_d:
        "Participants completing practical touchstone, acid testing, and bank valuation modules at EDII-TN.",

      enq_eyebrow: "Admissions Open",
      enq_title: "Begin Your <em>Appraisal</em> Career.",
      enq_lead:
        "Next 3-day batch: Jan 07, 08 & 09, 2027 in Villivakkam, Chennai. Reach out for fee details and seat booking.",
      enq_cta_page: "Go to Contact Page",
      enq_cta_wa: "Chat on WhatsApp",

      footer_desc:
        "Practical, ethical gold appraisal training in Chennai since 2009. Equipping aspiring appraisers with Trust • Technique • Training.",
      footer_links_t: "Explore",
      footer_contact_t: "Contact",
      footer_top: "Back to Opening ↑",
      footer_copy:
        "© 2026 24 KT Gold Appraisal Training Institute. All rights reserved.",

      /* About Page (about.html) */
      ab_hello: "HELLO,",
      ab_name: "I'M JOHN ANTONY",
      ab_tag1: "FOUNDER & LEAD TRAINER",
      ab_tag2: "19 YEARS TNSC BANK",
      ab_tag3: "1,000+ APPRAISERS TRAINED",
      ab_story_t: "Precision built on <em>trust</em>.",
      ab_story_p1:
        "Before launching 24 KT Gold Appraisal Training Institute in 2009, A. John Antony Ramesh (B.Com., M.Sc.Psy) spent 19 years inside TNSC Bank—serving 10 years at branch level issuing jewel loans and 9 years in the Vigilance Team detecting risk and spurious ornaments.",
      ab_story_p2:
        "With over 23 years of hands-on valuation mastery, he continues to mentor batches for Virat Vishwakarma Sevalaya (2025 onwards) and EDII (Entrepreneurship Development and Innovation Institute, 2026), turning complete beginners into confident, bank-ready gold appraisers.",
      ab_cta_course: "View 3-Day Course & Syllabus →",
      vision_k: "Vision",
      vision_t: "South India's Premier Gold Appraisal Center",
      vision_b:
        "To empower individuals with accurate, ethical, and industry-standard valuation skills under our core motto: Trust • Technique • Training.",
      mission_k: "Mission",
      mission_t: "Real Tools. Real Confidence. Real Careers.",
      mission_b:
        "To provide hands-on, practical training that equips aspiring professionals to accurately assess the Value of Gold and build rewarding careers in banking, finance, and the jewellery sector.",
      ab_exp_k: "Track Record",
      ab_exp_t: "23+ Years of <em>Real Experience</em>",
      led_1_t: "2026",
      led_1_r: "Jewel Appraiser Course Trainer — EDII",
      led_1_s: "Entrepreneurship Development and Innovation Institute",
      led_2_t: "2025 – Present",
      led_2_r: "Jewel Appraiser Course Trainer — Virat Vishwakarma Sevalaya",
      led_2_s: "Ongoing recurring batches across Chennai",
      led_3_t: "19 Years",
      led_3_r: "Banking Experience — TNSC Bank",
      led_3_s: "9 years Vigilance Team · 10 years Branch experience issuing jewel loans",
      led_4_t: "Core Specialty",
      led_4_r: "Purity Testing & Spurious Jewel Identification",
      led_4_s: "Over 1,000 gold appraisers trained across cooperative, government, and private institutions",

      /* Course Page (course.html) */
      cr_el_title:
        '<span class="el-hero__word1">gold</span><em class="el-hero__word2">appraisal</em>',
      cr_hero_note:
        "A 3-day intensive workshop teaching real touchstone rubbing, acid testing, wastage math, and fake-jewellery detection—built for jobs in banks and finance institutions.",
      cr_spec_1_k: "Schedule",
      cr_spec_1_v: "3 Days · 10:00 AM – 5:00 PM",
      cr_spec_2_k: "Eligibility",
      cr_spec_2_v: "Age 18+ · 10th Standard Pass & Above",
      cr_spec_3_k: "Venue",
      cr_spec_3_v: "Villivakkam, Chennai · Jan 07–09, 2027",
      cr_spec_4_k: "Admissions",
      cr_hero_syl: "Explore 08 Modules ↓",
      cr_lead_sub:
        "Train directly on touchstones, precision weighing scales, microscopes, and testing salts — turning practical testing into calm, bank-ready precision across 8 core modules.",
      cov_title: "What You Will <em>Learn!</em>",
      cov_prog_label: "Modules Explored",
      cr_adm_t: "Career pathways &amp; <em>admissions!</em>",
      cr_adm_sub:
        "Prepares graduates for Cooperative Banks, Public Sector Banks, Pawnshops, and Private Finance Firms. Bring Aadhaar Card copy, 10th+ Qualification Certificate, and 2 passport photos to join the Jan 07–09, 2027 Villivakkam batch.",
      cr_adm_cta: "Reserve Your Seat",
      syl_1_t: "Gold Jewels Wastage",
      syl_1_d:
        "Understand making wastage (சேதாரம்), stone/enamel deductions, and how real-world banks and pawnshops treat wastage during pledge valuation.",
      syl_2_t: "Rubbing Practice",
      syl_2_d:
        "Guided hands-on touchstone rubbing technique — depth, angle, pressure, and clean streak placement without damaging the customer's ornament.",
      syl_3_t: "Karat Identification & Acid Testing",
      syl_3_d:
        "Accurately read streak reactions across 18K, 20K, 22K, and 24K standards using controlled testing acids and salts.",
      syl_4_t: "Precious & Base Metal Identification (Practicals)",
      syl_4_d:
        "Practical sessions distinguishing gold from silver, brass, copper, nickel, and mixed-alloy imitations using physical and chemical checks.",
      syl_5_t: "Electroplating & Fake Jewellery Identification",
      syl_5_d:
        "Spot layered gold plating, heavy solder joints, filled ornaments, and modern spurious pieces designed to pass casual inspection.",
      syl_6_t: "Basic Metallurgy of Gold",
      syl_6_d:
        "Essential alloying knowledge, melting behavior, hallmark awareness, and how copper, silver, or zinc affect color, weight, and test reactions.",
      syl_7_t: "Risk Involved in Uncommon Items",
      syl_7_d:
        "Assess complex ornaments — hollow bangles, enamel work, threaded beads, wax-filled pieces, and stone-heavy jewellery — to prevent valuation loss.",
      syl_8_t: "Gross Weight & Net Weight Calculation",
      syl_8_d:
        "Step-by-step bank valuation sheet math: gross weight, permissible deductions, net gold weight, purity conversion, and 75% loan-to-value calculation.",
      syl24_eyebrow: "Complete Curriculum · 24 Topics",
      syl24_title: "Official 24-Topic <em>Syllabus Index</em>",
      syl24_sub:
        "Every foundational, metallurgical, hallmarking (BIS / HUID / KDM), acid-testing, and bank jewel-loan procedure covered across the 3-day workshop.",
      syl24_1: "Gold",
      syl24_2: "Metals",
      syl24_3: "General properties of metals; basic metallurgy",
      syl24_4: "Measurement systems used for weighing gold",
      syl24_5: "Karat",
      syl24_6: "Hallmark",
      syl24_7: "BIS",
      syl24_8: "HUID",
      syl24_9: "KDM",
      syl24_10: "Making charges (wastage / loss)",
      syl24_11: "Special characteristics of gold",
      syl24_12: "Special characteristics of silver",
      syl24_13: "History of gold prices",
      syl24_14: "Acids",
      syl24_15: "Pancha Loha (five-metal alloy)",
      syl24_16: "Measurement methods",
      syl24_17: "Quality assessment of gold jewellery",
      syl24_18: "Weighing scales",
      syl24_19: "Types of gold jewellery; weight of embedded stones",
      syl24_20: "Gold jewellery vs. imitation jewellery",
      syl24_21: "Dimensional changes in gold alloys",
      syl24_22: "Formulas",
      syl24_23: "Jewellery appraiser",
      syl24_24: "Bank loan procedures (against jewellery)",

      /* Contact Page (contact.html) */
      ct_eyebrow: "Admissions Open · Jan 07–09, 2027",
      ct_title: "YOUR APPRAISAL JOURNEY<br /><em>BEGINS HERE</em>",
      ct_sub:
        "Reach out directly to confirm batch seats, fee details, and venue instructions for Villivakkam, Chennai.",
      ct_card_t: "Contact Us",
      ct_phone_sub: "Direct Call Admissions",
      ct_wa_sub: "WhatsApp Admissions",
      ct_email_sub: "Official Institute Desk",
      ct_venue_val: "Villivakkam, Chennai",
      ct_venue_sub: "3-Day Training Venue · 10 AM – 5 PM",
      ct_docs_val: "Eligibility: Age 18+ · 10th Pass & Above",
      ct_docs_sub: "Bring Aadhaar, 10th+ Certificate & 2 Photos",
      ct_form_k: "DIRECT ADMISSIONS",
      ct_form_t: "Send An Enquiry",
      ct_form_s:
        "Fill in your details below — WhatsApp opens immediately with your message addressed to +91 9944773929.",
      f_name: "Your Name *",
      f_name_ph: "e.g. Karthik S.",
      f_phone: "Phone / WhatsApp Number *",
      f_phone_ph: "e.g. 98400 12345",
      f_age: "Age (18+) *",
      f_qual: "Qualification *",
      f_qual_select: "Select…",
      opt_10: "10th Standard",
      opt_12: "12th / Higher Secondary",
      opt_dip: "Diploma / ITI",
      opt_ug: "Undergraduate Degree",
      opt_pg: "Postgraduate & Above",
      f_msg: "Message / Batch Question (Optional)",
      f_msg_ph: "Fee details, batch timing, or directions…",
      f_submit: "Send Enquiry via WhatsApp",
      map_tab_office: "Office",
      map_tab_venue: "Training Venue",
      map_directions: "Open in Google Maps ↗",
    },

    ta: {
      nav_home: "முகப்பு",
      nav_about: "நிறுவனம்",
      nav_course: "பயிற்சி",
      nav_gallery: "புகைப்படங்கள்",
      nav_contact: "தொடர்பு",
      nav_cta: "விசாரணை",
      nav_menu: "பட்டியல்",
      nav_close: "மூடு",
      wa_direct: "நேரடி WhatsApp →",

      teaser_title: "தங்கத்தின் மதிப்பு",
      teaser_cta: "கீழே நகர்த்தவும்",

      hero_title_a: "தங்கத்தின்",
      hero_title_b: "உண்மை மதிப்பு",
      hero_crest_note: "சின்னத்தைக் காண்க",
      hero_kicker: "நகை மதிப்பீடு பயிற்சி",
      hero_desc:
        "23 ஆண்டுகளுக்கும் மேலான வங்கி மற்றும் மதிப்பீட்டு அனுபவத்துடன் 3 நாள் நேரடி பயிற்சி வகுப்பு.",
      hero_meta: "ஜனவரி 07–09, 2027 · வில்லிவாக்கம், சென்னை",
      hero_cta_primary: "இடம் பதிவு செய்க",
      hero_cta_secondary: "பாடத்திட்டம்",
      hero_right_note:
        "நம்பிக்கை • நுட்பம் • பயிற்சி. உரசுக்கல், எடை இயந்திரம், நுண்ணோக்கி மற்றும் சோதனை உப்புகளுடன் நேரடி பயிற்சி.",

      stat_1_label: "நிறுவப்பட்ட ஆண்டு",
      stat_1_note: "நேர்மையான மதிப்பீட்டு மரபு",
      stat_2_label: "ஆண்டுகள் அனுபவம்",
      stat_2_note: "தங்கம் தூய்மை & கடன் மதிப்பீடு",
      stat_3_label: "மதிப்பீட்டாளர்கள்",
      stat_3_note: "கூட்டுறவு, அரசு & தனியார்",
      stat_4_label: "வங்கி அனுபவம்",
      stat_4_note: "TNSC Bank · கண்காணிப்பு & கிளை",

      vision_eyebrow: "எங்களைப் பற்றி",
      vision_title: "<em>நம்பிக்கையால்</em> கட்டமைக்கப்பட்ட துல்லியம்.",
      vision_lead:
        "2009 முதல் சென்னையில் செயல்படும் 24 KT Gold Appraisal Training Institute, வங்கித் தரத்திற்கு ஏற்ற நேரடி நகை மதிப்பீட்டுப் பயிற்சியை வழங்குகிறது.",
      vision_k: "நோக்கம் (Vision)",
      vision_t: "தென்னிந்தியாவின் முதன்மை தங்க மதிப்பீட்டு மையம்",
      vision_b:
        "நம்பிக்கை • நுட்பம் • பயிற்சி என்ற கொள்கையின் கீழ் துல்லியமான, நேர்மையான மற்றும் தொழில்முறை மதிப்பீட்டுத் திறன்களை உருவாக்குதல்.",
      mission_k: "இலக்கு (Mission)",
      mission_t: "நேரடி கருவிகள். முழு நம்பிக்கை. சிறந்த வேலைவாய்ப்பு.",
      mission_b:
        "தங்கத்தின் உண்மையான மதிப்பைத் துல்லியமாகக் கணக்கிட்டு வங்கி, நிதி மற்றும் நகைத் துறையில் சிறந்த தொழில் வாழ்க்கையை அமைக்க உதவும் நடைமுறைப் பயிற்சி.",

      pillar_1_t: "நம்பிக்கை",
      pillar_1_d:
        "வங்கி கண்காணிப்பு மற்றும் நகைக் கடன் கிளை அனுபவத்தால் வழிநடத்தப்படும் நேர்மையான அணுகுமுறை.",
      pillar_2_t: "நுட்பம்",
      pillar_2_d:
        "உரசுக்கல், அமில சோதனை, உலோக அறிவியல் மற்றும் போலி நகை அடையாளம் காண்பதில் நேரடி பயிற்சி.",
      pillar_3_t: "பயிற்சி",
      pillar_3_d:
        "தமிழ் மற்றும் ஆங்கிலத்தில் தெளிவாக நடத்தப்படும் 3 நாள் வேலைவாய்ப்பு மையமான பயிற்சி வகுப்பு.",

      spec_eyebrow: "நகை வகைகள்",
      spec_title: "நீங்கள் கற்றுக்கொள்ளும் நகை வகைகள்",
      spec_sub:
        "பழமையான கோவில் நகைகள் மற்றும் சங்கிலிகளின் தூய்மை & சேதாரக் கணக்கீடுகள்.",
      spec_1: "பழமையான வளையல்கள்",
      spec_2: "சாதாரண தங்க வளையல்கள்",
      spec_3: "கடா & வகைகள்",
      spec_4: "தங்கச் சங்கிலிகள்",
      about_tab_1: "நிறுவனம்",
      about_tab_2: "நோக்கம்",
      about_tab_3: "இலக்கு",
      about_bar_left: "நம்பிக்கை · நுட்பம் · பயிற்சி",
      explore_about: "மேலும் அறிய",
      explore_course: "முழு பாடத்திட்டம் காண்க",
      explore_founder: "நிறுவனர் முழு விவரம்",
      explore_gallery: "அனைத்து படங்களும் காண்க",

      course_eyebrow: "3 நாள் தீவிர பயிற்சி",
      course_title: "தங்க நகை மதிப்பீடு <em>பயிற்சி வகுப்பு</em>",
      c_card1_k: "பகுதி 01",
      c_card1_t: "தூய்மை & <em>அமில சோதனை</em>",
      c_card1_d:
        "உரசுக்கல் பயிற்சி, கேரட் பரிசோதனை (18K–24K) மற்றும் அடிப்படை உலோக அடையாளம் காண்பதில் நேரடி பயிற்சி.",
      c_card2_k: "பகுதி 02",
      c_card2_t: "போலி & <em>முலாம் கண்டறிதல்</em>",
      c_card2_d:
        "எலக்ட்ரோபிளேட்டிங், உள்ளீடற்ற வளையல்கள் மற்றும் நவீன போலி நகைகளை துல்லியமாகக் கண்டறியும் நுட்பங்கள்.",
      c_card3_k: "பகுதி 03",
      c_card3_t: "வங்கி கடன் <em>மதிப்பீடு</em>",
      c_card3_d:
        "மொத்த எடை, சேதாரக் கழிவுகள், நிகர தங்க எடை மற்றும் 75% வங்கி கடன் தொகை கணக்கீடு.",

      founder_cap: "<strong>அ. ஜான் அந்தோணி ரமேஷ்</strong>B.Com., M.Sc.(Psy) · சென்னை",
      founder_stamp_a: "23+ /",
      founder_stamp_b: "2009",
      founder_heading: "நிறுவனர்",
      founder_sub: "அ. ஜான் அந்தோணி ரமேஷ் · 19 ஆண்டுகள் TNSC Bank",
      founder_p1:
        "TNSC வங்கியில் 19 ஆண்டுகள் (9 ஆண்டுகள் கண்காணிப்புப் பிரிவு மற்றும் 10 ஆண்டுகள் கிளை நகைக் கடன் அனுபவம்) உட்பட 23 ஆண்டுகளுக்கும் மேலான மதிப்பீட்டு அனுபவத்துடன், 2009-ல் 24 KT பயிற்சி நிறுவனத்தை நிறுவினார்.",
      founder_p2:
        "விராட் விஸ்வகர்ம சேவாலயா (2025 முதல்) மற்றும் EDII (2026) ஆகியவற்றில் பயிற்சியாளராகச் செயல்பட்டு, இதுவரை கூட்டுறவு, அரசு மற்றும் தனியார் நிறுவனங்களுக்காக 1,000-க்கும் மேற்பட்ட மதிப்பீட்டாளர்களை உருவாக்கியுள்ளார்.",

      career_eyebrow: "வேலைவாய்ப்பு பாதைகள்",
      career_title: "நேரடி <em>வேலைவாய்ப்புக்கு</em> ஏற்ற பயிற்சி",
      career_1_t: "கூட்டுறவு வங்கிகள்",
      career_1_d: "நகைக் கடன் சரிபார்ப்பு மற்றும் கிளை மதிப்பீட்டாளர் பணிகள்.",
      career_2_t: "பொதுத்துறை வங்கிகள்",
      career_2_d: "வங்கி மதிப்பீட்டுத் தரங்களுக்குத் தகுதியான பயிற்சி.",
      career_3_t: "அடகு கடைகள்",
      career_3_d: "துல்லிய தூய்மை சோதனை மற்றும் தினசரி மதிப்பீடு.",
      career_4_t: "தனியார் நிதி நிறுவனங்கள்",
      career_4_d: "தங்கக் கடன் NBFC மற்றும் தனியார் நிறுவனப் பணிகள்.",

      gal_eyebrow: "பயிற்சி காட்சிகள்",
      gal_title: "நேரடி வகுப்புகள். உண்மையான பயிற்சி.",
      gal_sub: "பெரிதாகக் காண எந்தப் படத்தையும் கிளிக் செய்யவும்.",
      gal_1: "உரசுக்கல் மற்றும் சோதனை தட்டு நேரடி பயிற்சி",
      gal_2: "வகுப்பறை பாடம் — சேதாரம் & தூய்மைக் கணக்கீடு",
      gal_3: "VVS 10th Batch — LTV & கடன் மதிப்பீட்டு வகுப்பு",
      gal_4: "பயிற்சி கையேடுகளுடன் மாணவர்கள்",
      gal_5: "பயிற்சி நிறைவு குழுப் புகைப்படம்",
      gal_edii_1: "EDII-TN தங்க மதிப்பீட்டாளர் பயிற்சி குழு",
      gal_edii_2: "EDII-TN பயிற்சித் தொகுதி — சென்னை",
      kural_eyebrow: "திருக்குறள் · 267",
      kural_cite: "— திருக்குறள் 267 · திருவள்ளுவர்",
      kural_meaning:
        "நெருப்பில் சுடச் சுடப் பொன் ஒளிவிடுவது போல, விடாமுயற்சியும் பயிற்சியும் ஒருவரது திறமையை மெருகேற்றி ஒளிரச் செய்யும்.",
      edii_eyebrow: "நிறுவனப் பயிற்சி · 2026",
      edii_title: "EDII-TN <em>தங்க நகை மதிப்பீட்டாளர் பயிற்சி</em>",
      edii_desc:
        "தமிழ்நாடு தொழில்முனைவோர் மேம்பாடு மற்றும் புத்தாக்க நிறுவனத்தில் (EDII-TN) ஏ. ஜான் ஆண்டனி ரமேஷ் நகை மதிப்பீட்டாளர் பயிற்சியாளராகச் செயல்பட்டு, நேரடி தூய்மைச் சோதனை மற்றும் வங்கி மதிப்பீட்டுத் திறன்களைப் பயிற்றுவிக்கிறார்.",
      edii_card1_tag: "01 · பயிற்சி அறிமுகம்",
      edii_card1_t: "தங்க நகை மதிப்பீட்டாளர் பயிற்சித் திட்டம்",
      edii_card1_d:
        "EDII-TN தங்க நகை மதிப்பீட்டாளர் பயிற்சி வகுப்பில் உரையாற்றும் ஏ. ஜான் ஆண்டனி ரமேஷ்.",
      edii_card2_tag: "02 · பயிற்சி அணி",
      edii_card2_t: "EDII-TN சான்றிதழ் பெற்ற அணி",
      edii_card2_d:
        "2026 EDII-TN தங்க நகை மதிப்பீட்டாளர் அணியுடன் தலைமைப் பயிற்சியாளர் ஏ. ஜான் ஆண்டனி ரமேஷ்.",
      edii_card3_tag: "03 · பயிற்சி நிறைவு",
      edii_card3_t: "நேரடி நகை மதிப்பீட்டுப் பட்டதாரிகள்",
      edii_card3_d:
        "EDII-TN வகுப்பில் உரைகல், அமிலச் சோதனை மற்றும் வங்கி மதிப்பீட்டுப் பயிற்சியை நிறைவு செய்தவர்கள்.",

      enq_eyebrow: "முன்பதிவு தொடக்கம்",
      enq_title: "உங்கள் <em>மதிப்பீட்டுப்</em> பயணத்தைத் தொடங்குங்கள்.",
      enq_lead:
        "அடுத்த 3 நாள் வகுப்பு: ஜனவரி 07, 08, 09, 2027 — வில்லிவாக்கம், சென்னை. கட்டணம் மற்றும் முன்பதிவுக்கு தொடர்பு கொள்ளவும்.",
      enq_cta_page: "தொடர்பு பக்கத்திற்குச் செல்ல",
      enq_cta_wa: "WhatsApp-ல் பேசவும்",

      footer_desc:
        "2009 முதல் சென்னையில் நேர்மையான தங்க நகை மதிப்பீட்டுப் பயிற்சி. நம்பிக்கை • நுட்பம் • பயிற்சி.",
      footer_links_t: "இணைப்புகள்",
      footer_contact_t: "தொடர்பு",
      footer_top: "தொடக்கத்திற்கு ↑",
      footer_copy:
        "© 2026 24 KT Gold Appraisal Training Institute. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",

      /* About Page (about.html) */
      ab_hello: "வணக்கம்,",
      ab_name: "அ. ஜான் அந்தோணி ரமேஷ்",
      ab_tag1: "நிறுவனர் & தலைமை ஆசிரியர்",
      ab_tag2: "19 ஆண்டுகள் TNSC BANK",
      ab_tag3: "1,000+ மதிப்பீட்டாளர்கள் உருவாக்கம்",
      ab_story_t: "நம்பிக்கையால் கட்டமைக்கப்பட்ட <em>துல்லியம்</em>.",
      ab_story_p1:
        "2009-ல் 24 KT தங்க நகை மதிப்பீடு பயிற்சி நிறுவனத்தைத் தொடங்குவதற்கு முன், அ. ஜான் அந்தோணி ரமேஷ் (B.Com., M.Sc.Psy) TNSC வங்கியில் 19 ஆண்டுகள் பணியாற்றினார் — 10 ஆண்டுகள் கிளை நகைக் கடன் அனுபவமும் 9 ஆண்டுகள் கண்காணிப்புப் பிரிவில் போலி நகை கண்டறிதல் அனுபவமும் கொண்டவர்.",
      ab_story_p2:
        "23 ஆண்டுகளுக்கும் மேலான மதிப்பீட்டு அனுபவத்துடன், விராட் விஸ்வகர்ம சேவாலயா (2025 முதல்) மற்றும் EDII (2026) ஆகியவற்றில் தொடர்ந்து பயிற்சி வகுப்புகளை நடத்தி வருகிறார்.",
      ab_cta_course: "3 நாள் பயிற்சி & பாடத்திட்டம் காண்க →",
      vision_k: "நோக்கம் (Vision)",
      vision_t: "தென்னிந்தியாவின் முதன்மை தங்க மதிப்பீட்டு மையம்",
      vision_b:
        "நம்பிக்கை • நுட்பம் • பயிற்சி என்ற கொள்கையின் கீழ் துல்லியமான, நேர்மையான மற்றும் தொழில்முறை மதிப்பீட்டுத் திறன்களை உருவாக்குதல்.",
      mission_k: "இலக்கு (Mission)",
      mission_t: "நேரடி கருவிகள். முழு நம்பிக்கை. சிறந்த வேலைவாய்ப்பு.",
      mission_b:
        "தங்கத்தின் உண்மையான மதிப்பைத் துல்லியமாகக் கணக்கிட்டு வங்கி, நிதி மற்றும் நகைத் துறையில் சிறந்த தொழில் வாழ்க்கையை அமைக்க உதவும் நடைமுறைப் பயிற்சி.",
      ab_exp_k: "அனுபவப் பதிவு",
      ab_exp_t: "23+ ஆண்டுகால <em>உண்மை அனுபவம்</em>",
      led_1_t: "2026",
      led_1_r: "நகை மதிப்பீட்டாளர் பயிற்சியாளர் — EDII",
      led_1_s: "தொழில்முனைவோர் மேம்பாடு மற்றும் புத்தாக்க நிறுவனம்",
      led_2_t: "2025 – தற்போது",
      led_2_r: "நகை மதிப்பீட்டாளர் பயிற்சியாளர் — விராட் விஸ்வகர்ம சேவாலயா",
      led_2_s: "சென்னையில் தொடர்ந்து நடைபெறும் பயிற்சித் தொகுதிகள்",
      led_3_t: "19 ஆண்டுகள்",
      led_3_r: "வங்கி அனுபவம் — TNSC Bank",
      led_3_s: "9 ஆண்டுகள் கண்காணிப்புப் பிரிவு · 10 ஆண்டுகள் கிளை நகைக் கடன்",
      led_4_t: "சிறப்புத் துறை",
      led_4_r: "தூய்மை சோதனை & போலி நகை கண்டறிதல்",
      led_4_s: "கூட்டுறவு, அரசு மற்றும் தனியார் நிறுவனங்களுக்காக 1,000-க்கும் மேற்பட்ட மதிப்பீட்டாளர்கள்",

      /* Course Page (course.html) */
      cr_el_title:
        '<span class="el-hero__word1">தங்க நகை</span><em class="el-hero__word2">மதிப்பீடு</em>',
      cr_hero_note:
        "உரசுக்கல் பயிற்சி, அமில சோதனை, சேதாரக் கணக்கீடு மற்றும் போலி நகை அடையாளம் காணுதலைக் கற்பிக்கும் 3 நாள் தீவிர நேரடி பயிற்சி வகுப்பு.",
      cr_spec_1_k: "கால அளவு",
      cr_spec_1_v: "3 நாட்கள் · காலை 10 – மாலை 5",
      cr_spec_2_k: "கல்வித் தகுதி",
      cr_spec_2_v: "வயது 18+ · 10-ஆம் வகுப்பு & மேல்",
      cr_spec_3_k: "இடம்",
      cr_spec_3_v: "வில்லிவாக்கம், சென்னை · ஜன 07–09, 2027",
      cr_spec_4_k: "சேர்க்கை",
      cr_hero_syl: "08 பாடத்திட்டங்கள் ↓",
      cr_lead_sub:
        "உரசுக்கல், துல்லிய எடை இயந்திரம், நுண்ணோக்கி மற்றும் சோதனை உப்புகள் மூலம் 8 முக்கிய பகுதிகளில் நேரடிப் பயிற்சி பெறுங்கள்.",
      cov_title: "நீங்கள் <em>கற்றுக்கொள்வது!</em>",
      cov_prog_label: "பயிற்சி பகுதிகள்",
      cr_adm_t: "வேலைவாய்ப்பு &amp; <em>சேர்க்கை விவரம்!</em>",
      cr_adm_sub:
        "கூட்டுறவு வங்கிகள், பொதுத்துறை வங்கிகள், அடகு கடைகள் மற்றும் தனியார் நிதி நிறுவன வேலைவாய்ப்புகளுக்கு தயார்படுத்துகிறது. ஆதார் நகல், 10-ஆம் வகுப்பு சான்றிதழ் மற்றும் 2 புகைப்படங்களுடன் ஜனவரி 07–09, 2027 வகுப்பில் இணையுங்கள்.",
      cr_adm_cta: "இடத்தை முன்பதிவு செய்க",
      syl_1_t: "தங்க நகைகள் சேதாரம் (Gold Jewels Wastage)",
      syl_1_d:
        "சேதாரம், கல்/எனாமல் கழிவுகள் மற்றும் வங்கி/அடகு கடைகளில் மதிப்பீட்டின் போது பயன்படுத்தப்படும் நடைமுறைக் கணக்கீடுகள்.",
      syl_2_t: "உரசு பயிற்சி (Rubbing Practice)",
      syl_2_d:
        "நகைக்கு சேதம் இல்லாமல் உரசுக்கல்லில் சரியான கோணம் மற்றும் அழுத்தத்துடன் கோடு இழுக்கும் நேரடி பயிற்சி.",
      syl_3_t: "கேரட் அடையாளம் & அமில சோதனை",
      syl_3_d:
        "18K, 20K, 22K மற்றும் 24K தங்கத் தரங்களை சோதனை அமிலங்கள் மற்றும் உப்புகள் மூலம் துல்லியமாக அறிதல்.",
      syl_4_t: "விலைமதிப்பற்ற & அடிப்படை உலோக அடையாளம்",
      syl_4_d:
        "தங்கம், வெள்ளி, பித்தளை, செம்பு மற்றும் கலப்பு உலோகங்களை நேரடி சோதனைகள் மூலம் வேறுபடுத்தி அறிதல்.",
      syl_5_t: "முலாம் பூசுதல் & போலி நகை அடையாளம்",
      syl_5_d:
        "எலக்ட்ரோபிளேட்டிங், கனமான பற்றவைப்புகள் மற்றும் நவீன போலி நகைகளை துல்லியமாகக் கண்டறியும் முறைகள்.",
      syl_6_t: "தங்கத்தின் அடிப்படை உலோகவியல்",
      syl_6_d:
        "உலோகக் கலவைகள், உருகுநிலை, ஹால்மார்க் அறிவு மற்றும் நிறம்/எடை மாற்றங்களைப் புரிந்துகொள்ளுதல்.",
      syl_7_t: "வழக்கத்திற்கு மாறான நகைகளில் உள்ள அபாயம்",
      syl_7_d:
        "உள்ளீடற்ற வளையல்கள், எனாமல் வேலைப்பாடு, மெழுகு நிரப்பப்பட்ட மற்றும் அதிக கல் பதித்த நகைகளின் இடர் மதிப்பீடு.",
      syl_8_t: "மொத்த எடை & நிகர எடை கணக்கீடு",
      syl_8_d:
        "மொத்த எடை, கழிவுகள், நிகர எடை, கேரட் மாற்றம் மற்றும் 75% வங்கி கடன் தொகை கணக்கிடும் முழு முறை.",
      syl24_eyebrow: "முழு பாடத்திட்டம் · 24 தலைப்புகள்",
      syl24_title: "அதிகாரப்பூர்வ 24-தலைப்பு <em>பாடத்திட்டம்</em>",
      syl24_sub:
        "அடிப்படை உலோகவியல், ஹால்மார்க் (BIS / HUID / KDM), அமிலச் சோதனை மற்றும் வங்கி நகைக் கடன் நடைமுறைகள் அனைத்தையும் உள்ளடக்கிய 3 நாள் பயிற்சி.",
      syl24_1: "தங்கம்",
      syl24_2: "உலோகங்கள்",
      syl24_3: "உலோகங்களின் பொது பண்புகள்; அடிப்படை உலோகவியல்",
      syl24_4: "தங்கத்தின் எடையை அளவிட பயன்படுத்தப்படும் அளவீடு முறைகள்",
      syl24_5: "காரட்",
      syl24_6: "ஹால்மார்க்",
      syl24_7: "BIS",
      syl24_8: "HUID",
      syl24_9: "KDM",
      syl24_10: "சேதாரம்",
      syl24_11: "தங்கத்தின் சிறப்பு இயல்புகள்",
      syl24_12: "வெள்ளியின் சிறப்பு இயல்புகள்",
      syl24_13: "தங்கத்தின் விலை வரலாறு",
      syl24_14: "அமிலங்கள்",
      syl24_15: "பஞ்ச உலோகம்",
      syl24_16: "அளவிடும் முறை",
      syl24_17: "தங்க நகையை தரம் பார்த்தல்",
      syl24_18: "தராசு",
      syl24_19: "தங்க நகைகளின் வகைகள், கல் எடை",
      syl24_20: "தங்க நகை, போலி நகை",
      syl24_21: "தங்க உரையின் பரிமாண மாற்றங்கள்",
      syl24_22: "சூத்திரங்கள்",
      syl24_23: "நகைமதிப்பீட்டாளர்",
      syl24_24: "வங்கியில் கடன் கொடுக்கும் முறைகள்",

      /* Contact Page (contact.html) */
      ct_eyebrow: "முன்பதிவு தொடக்கம் · ஜனவரி 07–09, 2027",
      ct_title: "உங்கள் மதிப்பீட்டுப் பயணம்<br /><em>இங்கே தொடங்குகிறது</em>",
      ct_sub:
        "பயிற்சி கட்டணம், இட இருப்பு மற்றும் வில்லிவாக்கம் வழி விவரங்களுக்கு நேரடியாகத் தொடர்பு கொள்ளவும்.",
      ct_card_t: "தொடர்பு விவரம்",
      ct_phone_sub: "நேரடி அழைப்பு முன்பதிவு",
      ct_wa_sub: "WhatsApp முன்பதிவு",
      ct_email_sub: "அதிகாரப்பூர்வ மின்னஞ்சல்",
      ct_venue_val: "வில்லிவாக்கம், சென்னை",
      ct_venue_sub: "3 நாள் பயிற்சி இடம் · காலை 10 – மாலை 5",
      ct_docs_val: "தகுதி: வயது 18+ · 10-ஆம் வகுப்பு & மேல்",
      ct_docs_sub: "ஆதார் நகல், கல்விச் சான்று & 2 புகைப்படங்கள்",
      ct_form_k: "நேரடி முன்பதிவு",
      ct_form_t: "விசாரணை அனுப்பவும்",
      ct_form_s:
        "உங்கள் விவரங்களை நிரப்பவும் — +91 9944773929 என்ற WhatsApp எண்ணுக்கு தயாரான செய்தியுடன் திறக்கும்.",
      f_name: "முழுப் பெயர் *",
      f_name_ph: "உதா. கார்த்திக்",
      f_phone: "கைபேசி / WhatsApp எண் *",
      f_phone_ph: "உதா. 98400 12345",
      f_age: "வயது (18+) *",
      f_qual: "கல்வித் தகுதி *",
      f_qual_select: "தேர்ந்தெடுக்கவும்…",
      opt_10: "10-ஆம் வகுப்பு",
      opt_12: "12-ஆம் வகுப்பு",
      opt_dip: "டிப்ளமோ / ITI",
      opt_ug: "இளங்கலை பட்டம்",
      opt_pg: "முதுகலை & மேல்",
      f_msg: "கூடுதல் தகவல் (விருப்பத்திற்குரியது)",
      f_msg_ph: "கட்டண விவரம், வகுப்பு நேரம் அல்லது கேள்விகள்…",
      f_submit: "WhatsApp-ல் அனுப்பவும்",
      map_tab_office: "அலுவலகம்",
      map_tab_venue: "பயிற்சி இடம்",
      map_directions: "Google Maps-ல் பார்க்க ↗",
    },
  };

  /* Input Modality */
  document.addEventListener(
    "pointerdown",
    () => (document.documentElement.dataset.input = "pointer"),
    { passive: true }
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab") document.documentElement.dataset.input = "keyboard";
  });

  let syncSlideLabel = null;
  let syncAboutRef = null;
  const slideSyncCallbacks = [];

  /* Language Switcher */
  const applyLang = (lang) => {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === "ta" ? "ta" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const key = el.dataset.i18nPh;
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {}
    moveNavIndicator();
    if (syncSlideLabel) syncSlideLabel();
    if (syncAboutRef) syncAboutRef();
  };
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  /* Gliding Indicator inside Floating Pill Navbar */
  const pillNav = document.getElementById("pillNav");
  const navIndicator = document.getElementById("navIndicator");
  const navLinks = Array.from(document.querySelectorAll(".pill-nav__link"));
  const linksWrap = document.querySelector(".pill-nav__links");

  function moveNavIndicator(targetEl) {
    if (!navIndicator || !linksWrap) return;
    const el =
      targetEl || navLinks.find((l) => l.classList.contains("is-active"));
    if (!el || el.offsetWidth === 0) {
      navIndicator.style.opacity = "0";
      return;
    }
    const wrapRect = linksWrap.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    navIndicator.style.width = `${elRect.width}px`;
    navIndicator.style.transform = `translate3d(${
      elRect.left - wrapRect.left
    }px, -50%, 0)`;
    navIndicator.style.opacity = "1";
  }

  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => moveNavIndicator(link));
  });
  linksWrap?.addEventListener("mouseleave", () => moveNavIndicator());
  window.addEventListener("resize", () => moveNavIndicator(), { passive: true });
  document.fonts?.ready.then(() => moveNavIndicator());

  /* Restore language */
  let initialLang = "en";
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "ta" || saved === "en") initialLang = saved;
  } catch {}
  applyLang(initialLang);

  /* Automatic Minimal Thirukkural Intro -> Parallax Hero Opening */
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const introOverlay = document.getElementById("introOverlay");
  const kuralWrap = document.getElementById("goldLoader") || document.getElementById("kuralOnly");
  const heroStage = document.getElementById("heroStage");
  const heroLeft = document.querySelector(".hero-c__left");
  const heroCenter = document.querySelector(".hero-c__center");
  const heroRight = document.querySelector(".hero-c__right");
  const progressBar = document.getElementById("scrollProgress");
  const waFloat = document.querySelector(".wa-float");

  let heroCurtainsPlayed = false;
  const revealHeroCurtains = () => {
    if (heroCurtainsPlayed) return;
    heroCurtainsPlayed = true;
    document.querySelectorAll(".hero-c .img-reveal").forEach((el, i) => {
      playCurtainReveal(el, i * 0.11);
    });
  };

  /* Solid Color Down → Top Curtain Reveal Helper (smooth eased 0.72s) */
  const playCurtainReveal = (container, delay = 0) => {
    if (!container || container.dataset.revealed === "1") return;
    container.dataset.revealed = "1";
    const curtain = container.querySelector(".img-reveal__curtain");
    const img = container.querySelector("img");
    if (prefersReduced) {
      container.classList.add("is-revealed");
      return;
    }
    if (window.gsap && curtain) {
      gsap.fromTo(
        curtain,
        { scaleY: 1, autoAlpha: 1, transformOrigin: "top center" },
        {
          scaleY: 0,
          duration: 0.72,
          delay,
          ease: "power3.inOut",
          onComplete: () => gsap.set(curtain, { autoAlpha: 0 }),
        }
      );
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.08 },
          {
            scale: 1,
            duration: 0.9,
            delay: delay + 0.02,
            ease: "power3.out",
          }
        );
      }
    } else {
      setTimeout(() => container.classList.add("is-revealed"), delay * 1000);
    }
  };

  const unlockScrollAndShowHero = () => {
    document.documentElement.classList.remove("intro-active");
    if (introOverlay) introOverlay.classList.add("is-done");
    revealHeroCurtains();
    updateScroll();
    document.getElementById("travelCrest")?.classList.add("is-active");
    window.dispatchEvent(new Event("crest:sync"));
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  };

  const playAutoIntro = () => {
    document.getElementById("travelCrest")?.classList.remove("is-active");
    if (!introOverlay || prefersReduced) {
      unlockScrollAndShowHero();
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    document.documentElement.classList.add("intro-active");
    introOverlay.classList.remove("is-done");
    heroCurtainsPlayed = false;

    // Reset hero curtains if replaying
    document.querySelectorAll(".hero-c .img-reveal").forEach((el) => {
      delete el.dataset.revealed;
      el.classList.remove("is-revealed");
      const c = el.querySelector(".img-reveal__curtain");
      if (c && window.gsap) gsap.set(c, { scaleY: 1, autoAlpha: 1 });
    });

    // Build & run 1–24 Beveled Gold Bar Ring sequence
    const ghostRing = document.getElementById("ghostRing");
    const barsRing = document.getElementById("barsRing");
    const dialNum = document.getElementById("dialNum");
    const dialKt = document.getElementById("dialKt");
    const dialShine = document.getElementById("dialShine");
    const holdMs = 3150;

    if (ghostRing && barsRing) {
      const SVG_NS = "http://www.w3.org/2000/svg";
      const TOTAL_BARS = 24;
      const CX = 220;
      const CY = 220;
      const RING_R = 148;
      const BAR_W = 24;
      const BAR_H = 52;
      const makeEl = (tag, attrs) => {
        const el = document.createElementNS(SVG_NS, tag);
        Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
        return el;
      };

      if (!barsRing.childElementCount) {
        for (let i = 0; i < TOTAL_BARS; i++) {
          const deg = i * (360 / TOTAL_BARS);
          const x = CX - BAR_W / 2;
          const y = CY - RING_R - BAR_H / 2;
          ghostRing.appendChild(
            makeEl("rect", {
              class: "bar-ghost",
              x,
              y,
              width: BAR_W,
              height: BAR_H,
              rx: 4,
              transform: `rotate(${deg} ${CX} ${CY})`,
            })
          );
          const rotWrap = makeEl("g", { transform: `rotate(${deg} ${CX} ${CY})` });
          const g = makeEl("g", { class: "gold-bar", filter: "url(#barDrop)" });
          g.appendChild(makeEl("rect", { x, y, width: BAR_W, height: BAR_H, rx: 4, fill: "url(#goldSideBevel)" }));
          g.appendChild(makeEl("rect", { x: x + 1, y: y + 1, width: BAR_W - 3, height: BAR_H - 3, rx: 3.2, fill: "url(#goldTopBevel)" }));
          g.appendChild(makeEl("rect", { class: "bar-face", x: x + 3.2, y: y + 3.2, width: BAR_W - 6.4, height: BAR_H - 6.4, rx: 2, fill: "url(#goldFaceGrad)" }));
          rotWrap.appendChild(g);
          barsRing.appendChild(rotWrap);
        }
      }

      const barGroups = Array.from(barsRing.querySelectorAll(".gold-bar"));
      barGroups.forEach((g) => g.classList.remove("is-lit", "is-flash"));
      dialKt?.classList.remove("is-visible");
      dialShine?.classList.remove("is-sweeping");
      if (dialNum) dialNum.textContent = "01";

      const stepMs = 100;
      for (let i = 0; i < TOTAL_BARS; i++) {
        setTimeout(() => {
          const bar = barGroups[i];
          if (!bar) return;
          bar.classList.add("is-lit", "is-flash");
          setTimeout(() => bar.classList.remove("is-flash"), 200);
          if (dialNum) {
            dialNum.textContent = String(i + 1).padStart(2, "0");
            dialNum.classList.add("is-bump");
            setTimeout(() => dialNum.classList.remove("is-bump"), 110);
          }
          if (i === TOTAL_BARS - 1) {
            setTimeout(() => {
              dialKt?.classList.add("is-visible");
              dialShine?.classList.add("is-sweeping");
            }, 120);
          }
        }, 120 + i * stepMs);
      }
    }

    if (window.gsap) {
      gsap.set(introOverlay, { yPercent: 0, autoAlpha: 1 });
      if (kuralWrap) gsap.set(kuralWrap, { y: 0, scale: 1, autoAlpha: 1 });
      if (heroStage) gsap.set(heroStage, { yPercent: 100 });
      if (heroLeft) gsap.set(heroLeft, { y: 42 });
      if (heroCenter) gsap.set(heroCenter, { y: 78 });
      if (heroRight) gsap.set(heroRight, { y: 112 });

      // Give visitors comfortable time to read Thirukkural 267,
      // then smoothly lift into the full Hero with layered column parallax
      const tl = gsap.timeline({
        delay: holdMs / 1000,
        onComplete: () => {
          gsap.set([heroStage, heroLeft, heroCenter, heroRight], {
            clearProps: "transform",
          });
          unlockScrollAndShowHero();
        },
      });

      // Thirukkural drifts upward & fades gently (parallax depth)
      if (kuralWrap) {
        tl.to(
          kuralWrap,
          {
            y: -110,
            scale: 0.93,
            autoAlpha: 0,
            duration: 1.45,
            ease: "power2.inOut",
          },
          0
        );
      }
      // Paper curtain lifts smoothly upward immediately
      tl.to(
        introOverlay,
        {
          yPercent: -100,
          duration: 1.85,
          ease: "power3.inOut",
        },
        0
      );
      // Hero stage glides up in sync with staggered column parallax
      if (heroStage) {
        tl.to(
          heroStage,
          {
            yPercent: 0,
            duration: 1.85,
            ease: "power3.inOut",
          },
          0
        );
      }
      if (heroLeft) {
        tl.to(heroLeft, { y: 0, duration: 1.9, ease: "power2.out" }, 0.16);
      }
      if (heroCenter) {
        tl.to(heroCenter, { y: 0, duration: 2.05, ease: "power2.out" }, 0.24);
      }
      if (heroRight) {
        tl.to(heroRight, { y: 0, duration: 2.15, ease: "power2.out" }, 0.34);
      }
      // Start Hero image curtains gently as columns glide into view
      tl.add(() => revealHeroCurtains(), 0.97);
    } else {
      // Simple CSS fallback if GSAP CDN unavailable
      setTimeout(() => {
        introOverlay.style.transition =
          "transform 1.4s cubic-bezier(0.76,0,0.24,1)";
        introOverlay.style.transform = "translateY(-100%)";
        setTimeout(unlockScrollAndShowHero, 1420);
      }, 3600);
    }
  };

  /* Smooth scroll-to-top / replay opening */
  document.querySelectorAll('a[href="#home"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
  document.getElementById("backToOpening")?.addEventListener("click", () => {
    playAutoIntro();
  });

  /* Scroll Progress, Nav Highlight & WhatsApp Visibility */
  const updateScroll = () => {
    const y = window.scrollY;
    const docH =
      document.documentElement.scrollHeight - window.innerHeight || 1;
    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / docH))})`;
    }
    pillNav?.classList.toggle("is-scrolled", y > 40);
    waFloat?.classList.toggle("is-hidden", y < 60 && document.documentElement.classList.contains("intro-active"));

    const marker = y + window.innerHeight * 0.42;
    let currentSec = "";
    const isHomePage = Boolean(document.getElementById("heroStage"));
    if (isHomePage) {
      for (const id of ["about", "course", "gallery", "enquire"]) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) currentSec = id;
      }
      navLinks.forEach((l) => {
        const href = l.getAttribute("href") || "";
        const slug = href.replace(".html", "").replace("#", "");
        l.classList.toggle("is-active", slug === currentSec);
      });
    }
    moveNavIndicator();
    if (syncSlideLabel) syncSlideLabel();
    if (syncAboutRef) syncAboutRef();
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("resize", updateScroll, { passive: true });
  updateScroll();

  /* Minimal Editorial "Who We Are" Interactive Story Switcher (01/03) */
  const ABOUT_STORIES = [
    {
      tag: "ESTD 2009",
      src: "images/training-theory-1.webp",
      alt: "Gold appraisal classroom session at 24 KT Institute",
      l1_en: "Who we",
      l2_en: "are",
      desc_en:
        "Established in 2009 in Chennai, 24 KT Gold Appraisal Training Institute turns hands-on gold testing into trusted, bank-ready skill.",
      l1_ta: "நாங்கள்",
      l2_ta: "யார்",
      desc_ta:
        "2009 முதல் சென்னையில் செயல்படும் 24 KT நிறுவனம், வங்கித் தரத்திற்கு ஏற்ற நேரடி தங்க நகை மதிப்பீட்டுப் பயிற்சியை வழங்குகிறது.",
    },
    {
      tag: "VISION",
      src: "images/training-practical.webp",
      alt: "Hands-on touchstone and acid testing demonstration",
      l1_en: "Our",
      l2_en: "vision",
      desc_en:
        "To be South India's premier gold appraisal center — empowering individuals with accurate, ethical, industry-standard valuation skills.",
      l1_ta: "எங்கள்",
      l2_ta: "நோக்கம்",
      desc_ta:
        "துல்லியமான, நேர்மையான மற்றும் தொழில்முறை மதிப்பீட்டுத் திறன்களை உருவாக்கும் தென்னிந்தியாவின் முதன்மை பயிற்சி மையமாகத் திகழ்வது.",
    },
    {
      tag: "MISSION",
      src: "images/training-theory-2.webp",
      alt: "Students practicing bank loan appraisal calculations",
      l1_en: "Our",
      l2_en: "mission",
      desc_en:
        "To equip aspiring professionals through real tools and practical training to build confident careers in banking, finance, and jewellery.",
      l1_ta: "எங்கள்",
      l2_ta: "இலக்கு",
      desc_ta:
        "நேரடி கருவிகள் மற்றும் நடைமுறைப் பயிற்சி மூலம் வங்கி, நிதி மற்றும் நகைத் துறையில் சிறந்த தொழில் வாழ்க்கையை உருவாக்குவது.",
    },
  ];
  let aboutIdx = 0;
  const aboutCountEl = document.getElementById("aboutCount");
  const aboutLine1El = document.getElementById("aboutLine1");
  const aboutLine2El = document.getElementById("aboutLine2");
  const aboutDescEl = document.getElementById("aboutDesc");
  const aboutTagEl = document.getElementById("aboutPhotoTag");
  const aboutPhotoEl = document.getElementById("aboutPhotoImg");
  const aboutTabCurtain = document.getElementById("aboutTabCurtain");
  const aboutTabLine = document.getElementById("aboutTabLine");
  const aboutTabs = Array.from(document.querySelectorAll(".about-min__tab"));

  const moveAboutTabLine = (instant = false) => {
    const active = aboutTabs[aboutIdx];
    if (!aboutTabLine || !active) return;
    const x = active.offsetLeft;
    const w = active.offsetWidth;
    if (window.gsap && !instant && !prefersReduced) {
      gsap.to(aboutTabLine, { x, width: w, duration: 0.45, ease: "power3.out" });
    } else if (window.gsap) {
      gsap.set(aboutTabLine, { x, width: w });
    } else {
      aboutTabLine.style.transform = `translateX(${x}px)`;
      aboutTabLine.style.width = `${w}px`;
    }
  };
  window.addEventListener("resize", () => moveAboutTabLine(true), { passive: true });
  document.fonts?.ready.then(() => moveAboutTabLine(true));

  let aboutAnimating = false;
  const renderAboutStory = (animate = false) => {
    const item = ABOUT_STORIES[aboutIdx];
    if (!item) return;
    const isTa = document.documentElement.lang === "ta";
    const applyText = () => {
      if (aboutCountEl) aboutCountEl.textContent = `0${aboutIdx + 1} / 03`;
      if (aboutTagEl) aboutTagEl.textContent = item.tag === "ESTD 2009" ? "ESTD 2009 · Chennai" : `${item.tag} · 24 KT`;
      if (aboutLine1El) aboutLine1El.textContent = isTa ? item.l1_ta : item.l1_en;
      if (aboutLine2El) aboutLine2El.textContent = isTa ? item.l2_ta : item.l2_en;
      if (aboutDescEl) aboutDescEl.textContent = isTa ? item.desc_ta : item.desc_en;
      aboutTabs.forEach((t, i) => {
        const active = i === aboutIdx;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      moveAboutTabLine(!animate);
    };
    const applyPhoto = () => {
      if (aboutPhotoEl && aboutPhotoEl.getAttribute("src") !== item.src) {
        aboutPhotoEl.src = item.src;
        aboutPhotoEl.alt = item.alt;
      }
    };

    if (animate && window.gsap && !prefersReduced) {
      if (aboutAnimating) return;
      aboutAnimating = true;
      // Awwwards masked headline exit + crisp burgundy photo curtain wipe!
      const tl = gsap.timeline({ onComplete: () => { aboutAnimating = false; } });
      if (aboutTabCurtain) {
        tl.fromTo(
          aboutTabCurtain,
          { scaleY: 0, transformOrigin: "bottom center" },
          { scaleY: 1, duration: 0.36, ease: "power3.inOut" },
          0
        )
          .add(applyPhoto, 0.36)
          .set(aboutTabCurtain, { transformOrigin: "top center" }, 0.36)
          .to(aboutTabCurtain, { scaleY: 0, duration: 0.48, ease: "power3.inOut" }, 0.42);
      } else {
        applyPhoto();
      }
      tl.to(
        [aboutLine1El, aboutLine2El],
        { yPercent: -108, duration: 0.32, stagger: 0.05, ease: "power3.in" },
        0
      )
        .to(aboutDescEl, { y: -12, opacity: 0, duration: 0.25, ease: "power2.in" }, 0)
        .add(applyText, 0.34)
        .fromTo(
          [aboutLine1El, aboutLine2El],
          { yPercent: 112 },
          { yPercent: 0, duration: 0.72, stagger: 0.08, ease: "power4.out" },
          0.38
        )
        .fromTo(
          aboutDescEl,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.62, ease: "power3.out" },
          0.46
        );
      if (aboutPhotoEl) {
        tl.fromTo(aboutPhotoEl, { scale: 1.09 }, { scale: 1, duration: 0.85, ease: "power3.out" }, 0.38);
      }
    } else {
      applyPhoto();
      applyText();
    }
  };
  aboutTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const nextIdx = Number(tab.dataset.aboutIdx);
      if (nextIdx === aboutIdx) return;
      aboutIdx = nextIdx;
      renderAboutStory(true);
    });
  });
  syncAboutRef = () => renderAboutStory(false);
  renderAboutStory(false);

  /* GSAP + ScrollTrigger Motion Choreography */
  const initGSAP = () => {
    if (!window.gsap || !window.ScrollTrigger || prefersReduced) {
      document.querySelectorAll(".reveal").forEach((el) =>
        el.classList.add("is-visible")
      );
      document
        .querySelectorAll(".img-reveal:not(.hero-c .img-reveal)")
        .forEach((el) => el.classList.add("is-revealed"));
      document
        .querySelectorAll(".coverage-item")
        .forEach((el) => el.classList.add("is-progressed"));
      const sylCountFallback = document.getElementById("syllabusCount");
      const sylPctFallback = document.getElementById("syllabusPct");
      if (sylCountFallback) sylCountFallback.textContent = "08";
      if (sylPctFallback) sylPctFallback.textContent = "100%";
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Every non-hero image gets the solid color DOWN -> TOP curtain wipe!
    document.querySelectorAll(".img-reveal").forEach((el) => {
      if (el.closest(".hero-c")) return;
      ScrollTrigger.create({
        trigger: el,
        start: "top 96%",
        once: true,
        onEnter: () => playCurtainReveal(el, 0),
      });
    });

    // Thirukkural 267 Home Section (GSAP masked line & gold rule reveal)
    if (document.getElementById("thirukkural")) {
      const kuralSectionTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#thirukkural",
          start: "top 82%",
          once: true,
        },
      });
      kuralSectionTl
        .from(["#kuralBandRuleTop", "#kuralBandRuleBottom"], {
          scaleX: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.inOut",
        })
        .from(
          ".kural-band__eyebrow",
          { y: 14, opacity: 0, duration: 0.6, ease: "power3.out" },
          0.12
        )
        .from(
          ".kural-band__line",
          {
            yPercent: 115,
            duration: 0.95,
            stagger: 0.16,
            ease: "power4.out",
          },
          0.18
        )
        .from(
          [".kural-band__cite", ".kural-band__meaning"],
          {
            y: 18,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
          },
          0.42
        );
    }

    // Awwwards-grade "Who We Are" GSAP Entrance + Scrubbed Parallax!
    if (document.getElementById("about")) {
      const aboutTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#about",
          start: "top 75%",
          once: true,
        },
      });
      aboutTl
        .from(".about-min__controls", {
          y: 18,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
        })
        .from(
          [".about-min__line1", ".about-min__line2"],
          {
            yPercent: 112,
            duration: 0.95,
            stagger: 0.11,
            ease: "power4.out",
          },
          0.08
        )
        .from(
          ".about-min__desc",
          {
            y: 22,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
          },
          0.26
        )
        .from(
          ".about-min__eyebrow",
          {
            y: 12,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          0.08
        );

      const mm = gsap.matchMedia();
      mm.add("(min-width: 961px)", () => {
        gsap.fromTo(
          "#aboutMainPhoto",
          { y: 34 },
          {
            y: -26,
            ease: "none",
            scrollTrigger: {
              trigger: "#about",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.75,
            },
          }
        );
        gsap.fromTo(
          "#aboutSidePhoto",
          { y: 58 },
          {
            y: -48,
            ease: "none",
            scrollTrigger: {
              trigger: "#about",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.75,
            },
          }
        );
        gsap.fromTo(
          "#aboutLine1",
          { x: -12 },
          {
            x: 10,
            ease: "none",
            scrollTrigger: {
              trigger: "#about",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.75,
            },
          }
        );
        gsap.fromTo(
          "#aboutLine2",
          { x: 14 },
          {
            x: -8,
            ease: "none",
            scrollTrigger: {
              trigger: "#about",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.75,
            },
          }
        );
      });
    }

    // Real ScrollTrigger Parallax on the Hero center haram & right photos!
    if (document.getElementById("home") && window.innerWidth > 960) {
      gsap.to("#heroHaramImg", {
        y: -58,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
      gsap.to(".hero-c__stack", {
        y: -36,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }

    // GSAP Scroll-Traveling Crest Choreography (Hero -> About -> Course -> Founder)
    const travelCrest = document.getElementById("travelCrest");
    const aHero = document.getElementById("crestAnchorHero");
    const aAbout = document.getElementById("crestAnchorAbout");
    const aCourse = document.getElementById("crestAnchorCourse");
    const aFounder = document.getElementById("crestAnchorFounder");

    if (travelCrest && aHero && aAbout && aCourse && aFounder) {
      const baseSize = 148;
      const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

      const getAnchorPos = (el) => {
        const r = el.getBoundingClientRect();
        return {
          cx: r.left + r.width / 2,
          cy: r.top + r.height / 2,
          docY: r.top + window.scrollY + r.height / 2,
          scale: Math.max(1, r.width / baseSize),
        };
      };

      let curX = 0;
      let curY = 0;
      let curRot = 0;
      let hasCrestInit = false;

      const syncTravelCrest = (time, deltaTime) => {
        if (window.innerWidth <= 960) {
          gsap.set(travelCrest, { autoAlpha: 0 });
          hasCrestInit = false;
          return;
        }
        if (document.documentElement.classList.contains("intro-active")) {
          hasCrestInit = false;
          return;
        }

        const sy = window.scrollY;
        const vh = window.innerHeight || 900;
        const pH = getAnchorPos(aHero);
        const pA = getAnchorPos(aAbout);
        const pC = getAnchorPos(aCourse);
        const pF = getAnchorPos(aFounder);

        const sAbout = Math.max(240, pA.docY - vh * 0.56);
        const sLeaveHero = Math.max(0, sAbout - vh * 0.52);
        const sCourse = Math.max(sAbout + 120, pC.docY - vh * 0.5);
        const sFounder = Math.max(sCourse + 120, pF.docY - vh * 0.68);

        let cx = pH.cx;
        let cy = pH.cy;
        // Keep full crest size across every section (never shrink while moving)
        const sc = pH.scale;
        let rot = 0;

        if (sy <= sLeaveHero) {
          cx = pH.cx;
          cy = pH.cy;
        } else if (sy < sAbout) {
          const t = easeInOutSine((sy - sLeaveHero) / (sAbout - sLeaveHero));
          cx = pH.cx + (pA.cx - pH.cx) * t;
          cy = pH.cy + (pA.cy - pH.cy) * t;
          rot = Math.sin(t * Math.PI) * 14;
        } else if (sy < sCourse) {
          const t = easeInOutSine((sy - sAbout) / (sCourse - sAbout));
          cx = pA.cx + (pC.cx - pA.cx) * t;
          cy = pA.cy + (pC.cy - pA.cy) * t;
          rot = Math.sin(t * Math.PI) * 18;
        } else if (sy < sFounder) {
          const t = easeInOutSine((sy - sCourse) / (sFounder - sCourse));
          cx = pC.cx + (pF.cx - pC.cx) * t;
          cy = pC.cy + (pF.cy - pC.cy) * t;
          rot = Math.sin(t * Math.PI) * 12;
        } else {
          // Locked inside Founder section: glides smoothly to Founder anchor
          cx = pF.cx;
          cy = pF.cy;
          rot = 0;
        }

        const targetX = cx - baseSize / 2;
        const targetY = cy - baseSize / 2;

        if (!hasCrestInit || typeof deltaTime !== "number") {
          curX = targetX;
          curY = targetY;
          curRot = rot;
          hasCrestInit = true;
        } else {
          const dt = Math.min(Math.max(deltaTime, 4) / 1000, 0.05);
          const smooth = 1 - Math.exp(-9.5 * dt);
          curX += (targetX - curX) * smooth;
          curY += (targetY - curY) * smooth;
          curRot += (rot - curRot) * smooth;
        }

        gsap.set(travelCrest, {
          autoAlpha: 1,
          x: curX,
          y: curY,
          scale: sc,
          rotation: curRot,
          force3D: true,
        });
      };

      gsap.ticker.add(syncTravelCrest);
      window.addEventListener(
        "crest:sync",
        () => {
          hasCrestInit = false;
          syncTravelCrest();
        },
        { passive: true }
      );
      window.addEventListener(
        "resize",
        () => {
          hasCrestInit = false;
          syncTravelCrest();
        },
        { passive: true }
      );
      syncTravelCrest();
    }

    // Founder Editorial Section ("THE FOUNDER")
    if (document.getElementById("founder") && document.getElementById("founderRule")) {
      const founderTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#founder",
          start: "top 75%",
          once: true,
        },
      });
      founderTl
        .from("#founderRule", {
          scaleX: 0,
          duration: 0.95,
          ease: "power3.inOut",
        })
        .from(
          "#founderHeading",
          {
            yPercent: 112,
            duration: 0.85,
            ease: "power4.out",
          },
          0.15
        )
        .from(
          "#founderSub",
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
          },
          0.28
        )
        .from(
          [".founder-ed__p", "#founder .explore-row"],
          {
            y: 22,
            opacity: 0,
            duration: 0.72,
            stagger: 0.12,
            ease: "power3.out",
          },
          0.36
        )
        .from(
          [".founder-ed__cap", ".founder-ed__stamp"],
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.22
        );

      const mmFounder = gsap.matchMedia();
      mmFounder.add("(min-width: 961px)", () => {
        gsap.fromTo(
          "#founderLeft",
          { y: 26 },
          {
            y: -22,
            ease: "none",
            scrollTrigger: {
              trigger: "#founder",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      });
    }

    // Dedicated About Page (about.html) GSAP Entrance
    if (document.querySelector(".olivia-hero")) {
      gsap.from(".olivia-hello", {
        x: -24,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
      });
      gsap.from(".olivia-name", {
        x: 24,
        opacity: 0,
        duration: 0.9,
        delay: 0.15,
        ease: "power3.out",
      });
      gsap.from(".olivia-tags span", {
        y: 12,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        delay: 0.25,
        ease: "power2.out",
      });
    }

    // Dedicated Course Page (course.html) GSAP Entrance & Syllabus Progress
    if (document.querySelector(".el-hero")) {
      gsap.from(
        [".el-hero__word1", ".el-hero__word2", ".el-spec", ".el-hero__caption"],
        {
          y: 20,
          opacity: 0,
          stagger: 0.08,
          duration: 0.85,
          ease: "power3.out",
        }
      );
    }

    const covGrid = document.querySelector(".coverage-grid");
    const covItems = Array.from(document.querySelectorAll(".coverage-item"));
    const sylFill = document.getElementById("syllabusProgressFill");
    const sylCount = document.getElementById("syllabusCount");
    const sylPct = document.getElementById("syllabusPct");
    if (covGrid && covItems.length) {
      if (sylFill) {
        ScrollTrigger.create({
          trigger: covGrid,
          start: "top 68%",
          end: "bottom 78%",
          scrub: 0.35,
          onUpdate: (self) => {
            const p = Math.min(1, Math.max(0, self.progress));
            gsap.set(sylFill, { scaleX: 0.125 + 0.875 * p });
            const activeNum = Math.min(
              covItems.length,
              Math.max(1, Math.round(1 + p * (covItems.length - 1)))
            );
            if (sylCount) sylCount.textContent = `0${activeNum}`;
            if (sylPct) sylPct.textContent = `${Math.max(12, Math.round(p * 100))}%`;
          },
        });
      }
      covItems.forEach((item) => {
        const bar = item.querySelector(".coverage-item__bar");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            once: true,
          },
        });
        tl.fromTo(
          item,
          { y: 18, opacity: 0.35 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" }
        );
        if (bar) {
          tl.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.75,
              ease: "power2.out",
              onStart: () => item.classList.add("is-progressed"),
            },
            0.08
          );
        }
      });
    }

    // Smooth entrance for alternating tilted Course cards
    document.querySelectorAll(".course-row").forEach((row, i) => {
      gsap.from(row, {
        y: 44,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: row,
          start: "top 85%",
          once: true,
        },
      });
    });

    // Standard silky reveal for remaining section blocks
    document.querySelectorAll(".reveal").forEach((el) => {
      if (el.closest("#about")) {
        el.style.opacity = "1";
        el.style.transform = "none";
        return;
      }
      gsap.to(el, {
        y: 0,
        opacity: 1,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
        },
      });
    });
  };
  initGSAP();
  playAutoIntro();

  /* Course Pill Accordion Interaction (always active including reduced motion) */
  const syllabusPills = Array.from(document.querySelectorAll(".el-pill"));
  syllabusPills.forEach((pill) => {
    const btn = pill.querySelector(".el-pill__trigger");
    btn?.addEventListener("click", () => {
      const willOpen = !pill.classList.contains("is-open");
      syllabusPills.forEach((p) => {
        p.classList.remove("is-open");
        p.querySelector(".el-pill__trigger")?.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        pill.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
      setTimeout(() => {
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      }, 380);
    });
  });

  /* Mobile Drawer */
  const menuBtn = document.getElementById("menuBtn");
  const menuBtnLabel = document.getElementById("menuBtnLabel");
  const mobileMenu = document.getElementById("mobileMenu");
  const syncMenuLabel = () => {
    if (!menuBtn || !menuBtnLabel) return;
    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
    const dict = I18N[document.documentElement.lang === "ta" ? "ta" : "en"];
    menuBtnLabel.textContent = isOpen ? dict.nav_close : dict.nav_menu;
  };
  const toggleMenu = (open) => {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
    syncMenuLabel();
  };
  slideSyncCallbacks.push(syncMenuLabel);
  menuBtn?.addEventListener("click", () => {
    toggleMenu(menuBtn.getAttribute("aria-expanded") !== "true");
  });
  mobileMenu?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => toggleMenu(false));
  });

  /* Stat Counters */
  const counters = document.querySelectorAll("[data-count]");
  const animateCounter = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const isYear = target >= 1900;
    if (prefersReduced || isYear) {
      el.textContent = `${
        isYear ? target : target.toLocaleString("en-IN")
      }${suffix}`;
      return;
    }
    const dur = 1100;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${Math.round(eased * target).toLocaleString(
        "en-IN"
      )}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window) {
    const cObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => cObs.observe(c));
  } else {
    counters.forEach(animateCounter);
  }

  /* Shared Editorial Slider Helper (Home Hero + About Hero Slideshows) */
  syncSlideLabel = () => slideSyncCallbacks.forEach((fn) => fn());

  const initEditorialSlider = ({
    sliderId,
    imgId,
    prevId,
    nextId,
    countId,
    labelId,
    dotSelector,
    slides,
    autoMs = 0,
  }) => {
    const sliderEl = document.getElementById(sliderId);
    const imgEl = document.getElementById(imgId);
    if (!sliderEl || !imgEl || !slides.length) return;

    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    const countEl = document.getElementById(countId);
    const labelEl = labelId ? document.getElementById(labelId) : null;
    const dots = dotSelector
      ? Array.from(sliderEl.querySelectorAll(dotSelector))
      : [];

    let slideIdx = 0;
    let sliding = false;
    let autoTimer = null;

    const syncUI = () => {
      const item = slides[slideIdx];
      if (!item) return;
      const isTa = document.documentElement.lang === "ta";
      imgEl.alt = isTa && item.alt_ta ? item.alt_ta : item.alt;
      if (countEl) {
        countEl.textContent = `0${slideIdx + 1} / 0${slides.length}`;
      }
      if (labelEl) {
        labelEl.textContent = isTa ? item.label_ta : item.label_en;
      }
      dots.forEach((dot, i) => {
        const active = i === slideIdx;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
      });
    };

    slideSyncCallbacks.push(syncUI);
    syncUI();

    slides.slice(1).forEach((s) => {
      const im = new Image();
      im.src = s.src;
    });

    const goSlide = (target, isAbsolute = false) => {
      if (sliding) return;
      const nextIdx = isAbsolute
        ? ((target % slides.length) + slides.length) % slides.length
        : (slideIdx + target + slides.length) % slides.length;
      if (nextIdx === slideIdx) return;

      const dir = isAbsolute ? (nextIdx > slideIdx ? 1 : -1) : target;
      sliding = true;
      slideIdx = nextIdx;
      const next = slides[slideIdx];

      const swap = () => {
        imgEl.src = next.src;
        syncUI();
        if (window.gsap && !prefersReduced) {
          gsap.fromTo(
            imgEl,
            { x: dir * 36, opacity: 0, scale: 0.96 },
            {
              x: 0,
              opacity: 1,
              scale: 1,
              duration: 0.45,
              ease: "power3.out",
              onComplete: () => {
                sliding = false;
              },
            }
          );
        } else {
          sliding = false;
        }
      };

      if (window.gsap && !prefersReduced) {
        gsap.to(imgEl, {
          x: dir * -30,
          opacity: 0,
          scale: 0.97,
          duration: 0.24,
          ease: "power2.in",
          onComplete: swap,
        });
      } else {
        swap();
      }
    };

    const stopAuto = () => {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    };
    const startAuto = () => {
      stopAuto();
      if (autoMs > 0 && !prefersReduced) {
        autoTimer = setInterval(() => {
          if (!document.hidden) goSlide(1);
        }, autoMs);
      }
    };

    prevBtn?.addEventListener("click", () => {
      goSlide(-1);
      startAuto();
    });
    nextBtn?.addEventListener("click", () => {
      goSlide(1);
      startAuto();
    });
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.dataset.slideTo ?? dot.dataset.aboutSlide);
        if (!Number.isNaN(idx)) {
          goSlide(idx, true);
          startAuto();
        }
      });
    });

    sliderEl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        goSlide(-1);
        startAuto();
      } else if (e.key === "ArrowRight") {
        goSlide(1);
        startAuto();
      }
    });

    let touchStartX = null;
    sliderEl.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.touches[0].clientX;
      },
      { passive: true }
    );
    sliderEl.addEventListener(
      "touchend",
      (e) => {
        if (touchStartX === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) > 42) {
          goSlide(dx < 0 ? 1 : -1);
          startAuto();
        }
      },
      { passive: true }
    );

    if (autoMs > 0) {
      sliderEl.addEventListener("mouseenter", stopAuto);
      sliderEl.addEventListener("mouseleave", startAuto);
      sliderEl.addEventListener("focusin", stopAuto);
      sliderEl.addEventListener("focusout", startAuto);
      startAuto();
    }
  };

  /* Homepage Center Gold Jewellery Slider */
  initEditorialSlider({
    sliderId: "heroSlider",
    imgId: "heroHaramImg",
    prevId: "heroPrev",
    nextId: "heroNext",
    countId: "heroSlideCount",
    labelId: "heroSlideLabel",
    slides: [
      {
        src: "images/jewelry-temple-haram.webp",
        alt: "Antique temple gold necklace set studied in appraisal training",
        alt_ta: "பயிற்சியில் ஆய்வு செய்யப்படும் பாரம்பரிய கோவில் ஹாரம் செட்",
        label_en: "Temple Haram Set",
        label_ta: "கோவில் ஹாரம் செட்",
      },
      {
        src: "images/jewelry-kundan-set.webp",
        alt: "Antique Kundan and Polki gold necklace set",
        alt_ta: "குந்தன் மற்றும் போல்கி தங்க நெக்லஸ் செட்",
        label_en: "Kundan Necklace Set",
        label_ta: "குந்தன் நெக்லஸ் செட்",
      },
      {
        src: "images/jewelry-plain-bangles.webp",
        alt: "Stack of plain polished gold bangles",
        alt_ta: "தங்க வளையல்கள் தொகுப்பு",
        label_en: "Plain Gold Bangles",
        label_ta: "தங்க வளையல்கள்",
      },
      {
        src: "images/jewelry-assorted-kadas.webp",
        alt: "Assorted engraved gold kadas and stone bangles",
        alt_ta: "பல்வேறு வடிவ தங்க கடா வளையல்கள்",
        label_en: "Assorted Gold Kadas",
        label_ta: "தங்க கடா வகைகள்",
      },
      {
        src: "images/jewelry-gold-chains.webp",
        alt: "Thin cable chain and heavy curb-link gold chain",
        alt_ta: "மற்றும் கனமான தங்கச் சங்கிலிகள்",
        label_en: "Gold Chains & Links",
        label_ta: "தங்கச் சங்கிலிகள்",
      },
    ],
  });

  /* About Page First-Section Training Slideshow (White Round Buttons + Dots) */
  initEditorialSlider({
    sliderId: "aboutHeroSlider",
    imgId: "aboutHeroImg",
    prevId: "aboutSlidePrev",
    nextId: "aboutSlideNext",
    countId: "aboutSlideCount",
    dotSelector: ".about-slide-dot",
    autoMs: 5200,
    slides: [
      {
        src: "images/training-practical.webp",
        alt: "Hands-on gold appraisal classroom training led by A. John Antony Ramesh",
        alt_ta: "அ. ஜான் அந்தோணி ரமேஷ் நடத்தும் நேரடி தங்க மதிப்பீட்டு பயிற்சி",
      },
      {
        src: "images/batch-group-1.webp",
        alt: "Certified graduates and trainer A. John Antony Ramesh at Chennai workshop",
        alt_ta: "பயிற்சி நிறைவு பெற்ற மாணவர்கள் மற்றும் பயிற்சியாளர் அ. ஜான் அந்தோணி ரமேஷ்",
      },
      {
        src: "images/training-theory-1.webp",
        alt: "Classroom session covering banking loan valuation and karat calculation",
        alt_ta: "வங்கி நகைக் கடன் மதிப்பீடு மற்றும் கேரட் கணக்கீட்டு வகுப்பு",
      },
      {
        src: "images/edii-training-1.webp",
        alt: "EDII-TN Gold Appraiser Training cohort with A. John Antony Ramesh",
        alt_ta: "EDII-TN தங்க மதிப்பீட்டாளர் பயிற்சி குழுவினர்",
      },
      {
        src: "images/edii-training-2.webp",
        alt: "EDII-TN Entrepreneurship Development and Innovation Institute training batch",
        alt_ta: "EDII-TN தொழில்முனைவோர் மேம்பாடு & புத்தாக்க நிறுவன பயிற்சி குழு",
      },
    ],
  });

  /* Course Page First-Section Luxury Slideshow */
  initEditorialSlider({
    sliderId: "courseHeroSlider",
    imgId: "courseHeroImg",
    prevId: "courseSlidePrev",
    nextId: "courseSlideNext",
    countId: "courseSlideCount",
    labelId: "courseSlideLabel",
    dotSelector: ".about-slide-dot",
    autoMs: 5200,
    slides: [
      {
        src: "images/hero-detail-bangles.webp",
        alt: "Antique gold ornaments analyzed for purity and stone deductions",
        alt_ta: "தூய்மை மற்றும் கல் கழிவு கணக்கீட்டிற்காக ஆய்வு செய்யப்படும் தங்க வளையல்கள்",
        label_en: "Gold Ornament Study",
        label_ta: "தங்க நகை ஆய்வு",
      },
      {
        src: "images/training-practical.webp",
        alt: "Hands-on touchstone rubbing and acid reaction training session",
        alt_ta: "நேரடி உரசுக்கல் மற்றும் அமில சோதனைப் பயிற்சி",
        label_en: "Touchstone & Acid Bench",
        label_ta: "உரசுக்கல் & அமில சோதனை",
      },
      {
        src: "images/course-kadas.webp",
        alt: "Crafted gold kadas inspected for hallmarking and base metal risks",
        alt_ta: "ஹால்மார்க் மற்றும் உலோகக் கலவை ஆய்வுக்கான தங்க கடாக்கள்",
        label_en: "Hallmark & Alloy Checks",
        label_ta: "ஹால்மார்க் & உலோக ஆய்வு",
      },
      {
        src: "images/training-theory-1.webp",
        alt: "Bank loan valuation math and wastage deduction lecture in classroom",
        alt_ta: "வங்கி நகைக் கடன் மற்றும் சேதாரக் கணக்கீட்டு வகுப்பு",
        label_en: "Bank Loan Valuation Math",
        label_ta: "வங்கி கடன் மதிப்பீடு",
      },
      {
        src: "images/batch-group-1.webp",
        alt: "Certified graduates of 3-day gold appraisal workshop in Chennai",
        alt_ta: "சென்னையில் 3 நாள் பயிற்சி நிறைவு செய்த சான்றிதழ் பெற்ற மாணவர்கள்",
        label_en: "Certified Workshop Batch",
        label_ta: "பயிற்சி பெற்ற மாணவர்கள்",
      },
    ],
  });

  /* Course Page Closing Batch & Classroom Slideshow */
  initEditorialSlider({
    sliderId: "courseBatchSlider",
    imgId: "batchHeroImg",
    prevId: "batchSlidePrev",
    nextId: "batchSlideNext",
    countId: "batchSlideCount",
    labelId: "batchSlideLabel",
    dotSelector: ".about-slide-dot",
    autoMs: 5600,
    slides: [
      {
        src: "images/batch-group-1.webp",
        alt: "24 KT certified gold appraiser batch graduates with founder A. John Antony Ramesh",
        alt_ta: "நிறுவனர் அ. ஜான் அந்தோணி ரமேஷ் உடன் சான்றிதழ் பெற்ற மாணவர் குழு",
        label_en: "Certified Graduates",
        label_ta: "பயிற்சி முடித்த குழு",
      },
      {
        src: "images/training-theory-4.webp",
        alt: "Whiteboard banking LTV math and appraisal class session",
        alt_ta: "வங்கி கடன் மதிப்பீடு மற்றும் தூய்மை கணக்கீட்டு வகுப்பு",
        label_en: "Classroom Theory",
        label_ta: "வகுப்பறை பயிற்சி",
      },
      {
        src: "images/batch-group-2.webp",
        alt: "Students completing the 3-day gold jewellery appraisal training workshop",
        alt_ta: "3 நாள் தங்க நகை மதிப்பீட்டுப் பயிற்சி முடித்த மாணவர்கள்",
        label_en: "Workshop Batch",
        label_ta: "பயிற்சித் தொகுதி",
      },
      {
        src: "images/training-practical.webp",
        alt: "Live touchstone rubbing and acid purity verification bench",
        alt_ta: "நேரடி உரசுக்கல் மற்றும் அமில சோதனைப் பயிற்சி",
        label_en: "Live Touchstone Bench",
        label_ta: "நேரடி சோதனை மேசை",
      },
      {
        src: "images/edii-training-1.webp",
        alt: "EDII-TN Gold Appraiser Training cohort in Chennai",
        alt_ta: "சென்னையில் EDII-TN தங்க மதிப்பீட்டாளர் பயிற்சி குழு",
        label_en: "EDII-TN Training Cohort",
        label_ta: "EDII-TN பயிற்சி குழு",
      },
    ],
  });

  /* Native Lightbox (Gallery Photos + Click-to-View Crest Logo on All Pages) */
  const tiles = Array.from(document.querySelectorAll(".gallery-tile"));
  let lightbox = document.getElementById("lightbox");
  if (!lightbox) {
    lightbox = document.createElement("dialog");
    lightbox.className = "lightbox";
    lightbox.id = "lightbox";
    lightbox.setAttribute("aria-label", "Image preview");
    lightbox.innerHTML =
      '<img class="lightbox__img" id="lightboxImg" src="" alt="" />' +
      '<div class="lightbox__bar">' +
      '<span class="lightbox__cap" id="lightboxCap"></span>' +
      '<div class="lightbox__controls">' +
      '<button class="lightbox__btn" id="lbClose" type="button" aria-label="Close preview">Close</button>' +
      "</div></div>";
    document.body.appendChild(lightbox);
  }
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCap");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");
  let lbIndex = 0;

  const showLightbox = (idx) => {
    if (!lightbox || !lbImg || !tiles.length) return;
    lbIndex = (idx + tiles.length) % tiles.length;
    const tile = tiles[lbIndex];
    const img = tile.querySelector("img");
    const cap = tile.querySelector("[data-cap]")?.textContent || img?.alt || "";
    lbImg.classList.remove("lightbox__img--crest");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    if (lbCap) lbCap.textContent = cap;
    if (lbPrev) lbPrev.style.display = "";
    if (lbNext) lbNext.style.display = "";
    if (!lightbox.open) lightbox.showModal();
  };

  const showLogoLightbox = () => {
    if (!lightbox || !lbImg) return;
    const isTa = document.documentElement.lang === "ta";
    lbImg.classList.add("lightbox__img--crest");
    lbImg.src = "images/crest.webp";
    lbImg.alt = "24 KT Gold Appraisal Training Institute Official Crest (ESTD 2009)";
    if (lbCap) {
      lbCap.textContent = isTa
        ? "24 KT தங்க நகை மதிப்பீடு பயிற்சி நிறுவனம் · சின்னம் (ESTD 2009)"
        : "24 KT Gold Appraisal Training Institute · Official Crest (ESTD 2009)";
    }
    if (lbPrev) lbPrev.style.display = "none";
    if (lbNext) lbNext.style.display = "none";
    if (!lightbox.open) lightbox.showModal();
  };

  tiles.forEach((tile, i) =>
    tile.addEventListener("click", () => showLightbox(i))
  );
  document.querySelectorAll("[data-view-logo]").forEach((btn) => {
    btn.addEventListener("click", showLogoLightbox);
  });
  lbPrev?.addEventListener("click", () => showLightbox(lbIndex - 1));
  lbNext?.addEventListener("click", () => showLightbox(lbIndex + 1));
  document
    .getElementById("lbClose")
    ?.addEventListener("click", () => lightbox?.close());
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox?.open || lbPrev?.style.display === "none") return;
    if (e.key === "ArrowRight") showLightbox(lbIndex + 1);
    if (e.key === "ArrowLeft") showLightbox(lbIndex - 1);
  });

  /* WhatsApp Enquiry Form & Map Switcher (contact.html) */
  const form = document.getElementById("enquiryForm");
  const statusEl = document.getElementById("formStatus");
  const setError = (id, msg) => {
    const field = document.getElementById(id)?.closest(".field");
    if (!field) return;
    field.classList.toggle("has-error", Boolean(msg));
    const err = field.querySelector(".field__error");
    if (err) err.textContent = msg;
  };
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const isTa = document.documentElement.lang === "ta";
    const name = document.getElementById("fName").value.trim();
    const phone = document.getElementById("fPhone").value.replace(/[^\d+]/g, "");
    const age = document.getElementById("fAge").value.trim();
    const qual = document.getElementById("fQual").value;
    const msg = document.getElementById("fMsg").value.trim();

    let ok = true;
    setError("fName", "");
    setError("fPhone", "");
    setError("fAge", "");
    setError("fQual", "");

    if (name.length < 2) {
      setError("fName", isTa ? "பெயரை உள்ளிடவும்." : "Please enter your full name.");
      ok = false;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError(
        "fPhone",
        isTa ? "சரியான 10 இலக்க எண்ணை உள்ளிடவும்." : "Enter a valid 10-digit phone number."
      );
      ok = false;
    }
    const ageNum = Number(age);
    if (!age || isNaN(ageNum) || ageNum < 18 || ageNum > 85) {
      setError(
        "fAge",
        isTa ? "வயது 18 அல்லது அதற்கு மேல் இருக்க வேண்டும்." : "Eligibility requires age 18 or above."
      );
      ok = false;
    }
    if (!qual) {
      setError(
        "fQual",
        isTa ? "கல்வித் தகுதியைத் தேர்ந்தெடுக்கவும்." : "Please select your qualification."
      );
      ok = false;
    }
    if (!ok) return;

    const lines = [
      "Hello 24 KT Gold Appraisal Training Institute,",
      "I would like to enquire about the upcoming 3-Day Gold Jewellery Appraisal Workshop (Jan 07–09, 2027, Villivakkam, Chennai).",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Age: ${age}`,
      `Qualification: ${qual}`,
    ];
    if (msg) lines.push(`Message: ${msg}`);

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    if (statusEl) {
      statusEl.innerHTML = isTa
        ? `உங்கள் விவரங்கள் தயாராக உள்ளன. WhatsApp திறக்கவில்லையா? <a href="${waUrl}" target="_blank" rel="noopener">இங்கே கிளிக் செய்து அனுப்பவும் →</a>`
        : `Your enquiry message is ready. If WhatsApp did not open automatically, <a href="${waUrl}" target="_blank" rel="noopener">tap here to send it →</a>`;
      statusEl.classList.add("is-visible");
    }
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  const MAP_DATA = {
    villivakkam: {
      title_en: "24 KT Institute — Villivakkam",
      title_ta: "24 KT நிறுவனம் — வில்லிவாக்கம், சென்னை",
      addr_en: "Villivakkam, Chennai · Batch: Jan 07, 08 & 09, 2027 (10 AM – 5 PM)",
      addr_ta: "வில்லிவாக்கம், சென்னை · ஜனவரி 07, 08 & 09, 2027 (காலை 10 – மாலை 5)",
      embed:
        "https://www.openstreetmap.org/export/embed.html?bbox=80.1800%2C13.0880%2C80.2350%2C13.1280&layer=mapnik&marker=13.1086%2C80.2089",
      gmaps:
        "https://www.google.com/maps/search/?api=1&query=Villivakkam+Chennai+Tamil+Nadu",
    },
  };
  let activeMapKey = "villivakkam";
  const mapTabs = Array.from(document.querySelectorAll(".map-tab"));
  const mapIframe = document.getElementById("mapIframe");
  const mapTitle = document.getElementById("mapTitle");
  const mapAddr = document.getElementById("mapAddr");
  const mapDirBtn = document.getElementById("mapDirBtn");

  const renderMapCard = (reloadIframe = false) => {
    const info = MAP_DATA[activeMapKey];
    if (!info) return;
    const isTa = document.documentElement.lang === "ta";
    if (mapTitle) mapTitle.textContent = isTa ? info.title_ta : info.title_en;
    if (mapAddr) mapAddr.textContent = isTa ? info.addr_ta : info.addr_en;
    if (mapDirBtn) mapDirBtn.href = info.gmaps;
    if (reloadIframe && mapIframe) mapIframe.src = info.embed;
    mapTabs.forEach((b) => b.classList.toggle("is-active", b.dataset.map === activeMapKey));
  };
  mapTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMapKey = btn.dataset.map;
      renderMapCard(true);
    });
  });

  const prevSyncAbout = syncAboutRef;
  syncAboutRef = () => {
    if (prevSyncAbout) prevSyncAbout();
    renderMapCard(false);
  };
  renderMapCard(false);
})();
