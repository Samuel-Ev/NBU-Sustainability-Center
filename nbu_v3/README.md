# NBU Centre for Sustainability, Research & Innovation
## Website — Developer & Content Handover Guide

---

## PROJECT OVERVIEW

> **Version 2** — Updated colour system: Red dominant, green sustainability touches, minimal blue.


This is the complete static website for the **NBU Centre for Sustainability, Research & Innovation**, Nigerian British University.

**Pages included:**
- `index.html` — Homepage
- `about.html` — About the Centre
- `programmes.html` — Programmes
- `research.html` — Research & Innovation
- `news.html` — News & Insights
- `contact.html` — Contact

**Shared files:**
- `style.css` — All shared styles (used by every page)
- `shared.js` — Shared navigation & footer (injected into every page)
- `nbu-logo.webp` — NBU Official Logo ✅ (already included)
- `prme-logo.svg` — PRME Logo ✅ (already included)

---

## HOW TO VIEW THE WEBSITE

1. Unzip the folder
2. Open any `.html` file in **Google Chrome** or any modern browser
3. All pages link to each other — navigate normally

> ⚠️ The website requires an internet connection to load Google Fonts and Lucide icons from CDN. For offline use, these can be downloaded and self-hosted.

---

## ✅ WHAT IS ALREADY DONE

- All 6 pages fully built and linked
- Real content from your PDF brochure used throughout:
  - Centre name, tagline, vision, mission, objectives, core values
  - Acting Director: Dr. Marshall Ekpete
  - Phone: +234 806 504 6000
  - Address: Km 10 Port Harcourt/Aba Expressway, Asa, Abia State, Nigeria
  - Social handles: @nbu_ng (X/Twitter), @nbu_edu (Instagram/TikTok), nbu.edu.ng
  - PRME affiliation, NUC approval, UN SDG alignment
- NBU Official Logo displayed in navbar and footer
- PRME Logo displayed in navbar and footer
- Mobile responsive (hamburger menu + sidebar)
- Colour scheme: Red + Blue (NBU brand) + Green (sustainability)
- Lucide outline icons used throughout (no emojis)
- Working contact forms (alert on submit — needs backend to send real emails)
- Programme filter bar with category filtering
- Hero image slider (3 slides, auto-advances)
- Thematic focus area tabs
- All 17 UN SDG goals displayed with correct colours
- Footer with all real contact details and social links

---

## 🖼️ IMAGES YOU NEED TO ADD

All images go in the `images/` folder. Below is the exact list.

### LOGOS (Root folder — already done)
| File | Status | Notes |
|------|--------|-------|
| `nbu-logo.webp` | ✅ Done | NBU Official Logo |
| `prme-logo.svg` | ✅ Done | PRME Logo |
| `business-school-logo.png` | ❌ **ADD THIS** | NBU Business School logo — place in root folder, then add `<img src="business-school-logo.png">` in navbar inside `shared.js` |

### HERO SLIDER IMAGES (index.html)
| File to create | Where used | Suggested content |
|---------------|-----------|-------------------|
| `images/hero-1.jpg` | Slide 1 background | NBU campus, students, or sustainability imagery (green/nature) |
| `images/hero-2.jpg` | Slide 2 background | SDG/sustainability themed — global/Africa map or hands holding earth |
| `images/hero-3.jpg` | Slide 3 background | NBU Business School — convocation, lecture hall, or students |

**To add them:** In `index.html`, find each `.slide-bg` div and add the background image:
```html
<div class="slide-bg" style="background-image:url('images/hero-1.jpg'); background-size:cover; background-position:center;"></div>
```

### ABOUT PAGE IMAGES (about.html)
| File to create | Where used | Suggested content |
|---------------|-----------|-------------------|
| `images/about-centre.jpg` | About page intro | Centre building, lab, or teamwork photo |
| `images/team-dr-marshall-ekpete.jpg` | Team card — Dr. Marshall Ekpete | Professional headshot |
| `images/team-member-2.jpg` | Second team card | Professional headshot |
| `images/team-member-3.jpg` | Third team card | Professional headshot |

**To add team photo:** In `about.html`, find the team card and replace:
```html
<!-- REPLACE: <img src="images/team-dr-marshall-ekpete.jpg" alt="Dr. Marshall Ekpete" style="width:100%;height:100%;object-fit:cover;"> -->
```
with:
```html
<img src="images/team-dr-marshall-ekpete.jpg" alt="Dr. Marshall Ekpete" style="width:100%;height:100%;object-fit:cover;">
```

### FOCUS AREA IMAGES (index.html)
| File to create | Where used | Suggested content |
|---------------|-----------|-------------------|
| `images/focus-bg.jpg` | Focus area section background | NBU lecture hall or seminar room (like LBS screenshot) |
| `images/focus-corporate.jpg` | Corporate Sustainability tab | Business meeting, boardroom |
| `images/focus-leadership.jpg` | Responsible Leadership tab | Leadership training, workshop |
| `images/focus-circular.jpg` | Circular Economy tab | Recycling, green technology |
| `images/focus-nonprofit.jpg` | Nonprofit tab | Community work, social enterprise |
| `images/focus-policy.jpg` | Public Policy tab | Government building, policy discussion |

**To add focus background:** In `index.html`, find `.focus-bg` and add:
```html
<div class="focus-bg" style="background-image:url('images/focus-bg.jpg'); background-size:cover; background-position:center;">
```

### PROGRAMME IMAGES (programmes.html)
| File to create | Where used | Suggested content |
|---------------|-----------|-------------------|
| `images/prog-leadership.jpg` | Sustainable Business Leadership card | Executive training session |
| `images/prog-sdg.jpg` | SDGs Education card | SDG wheel, global goals imagery |
| `images/prog-policy.jpg` | Policy Advocacy card | Policy/government meeting |
| `images/prog-research.jpg` | Research Grant Management card | Lab, research setting |
| `images/prog-circular.jpg` | Circular Economy card | Waste management, recycling |
| `images/prog-custom.jpg` | Bespoke Training card | In-house training session |

**To add programme photo:** In `programmes.html`, inside each `.prog-card-img` div, replace the SVG icon with:
```html
<img src="images/prog-leadership.jpg" alt="Programme name" style="width:100%;height:100%;object-fit:cover;">
```

### NEWS IMAGES (news.html)
| File to create | Where used | Suggested content |
|---------------|-----------|-------------------|
| `images/news-featured.jpg` | Featured article | Climate/sustainability report imagery |
| `images/news-1.jpg` | Conference article | Conference hall, event photo |
| `images/news-2.jpg` | IFRS Standards article | Business/finance imagery |
| `images/news-3.jpg` | Programmes article | Students/campus |
| `images/news-4.jpg` | Circular Economy article | Green/recycling imagery |
| `images/news-5.jpg` | PRME article | PRME/SDG imagery |
| `images/news-6.jpg` | Forum article | Forum/conference photo |

**Recommended image size:** 800×500px minimum, JPG format, optimised for web (under 300KB each).

### VIDEO THUMBNAIL (index.html & about.html)
| File to create | Where used |
|---------------|-----------|
| `images/video-thumb.jpg` | Video placeholder on homepage and about page |

**To add a YouTube video:** Replace the `.about-video-thumb` div with:
```html
<iframe width="100%" height="100%" src="https://www.youtube.com/embed/YOUR_VIDEO_ID" frameborder="0" allowfullscreen style="display:block;"></iframe>
```

---

## 📝 CONTENT TO UPDATE

### All pages — Update when available:
| Item | Location | Current placeholder |
|------|----------|-------------------|
| Business School Logo | `shared.js` navbar | Text placeholder |
| Team member names & bios | `about.html` | 2 placeholder cards |
| Annual report PDFs | `index.html`, `about.html` | `href="#"` links |
| Partner logos | `index.html` partners section | Text chips |
| Real news articles | `news.html` | Placeholder articles |
| Upcoming events | `news.html`, `research.html` | Placeholder dates |
| Google Maps embed | `contact.html` | Placeholder map |
| Video embed URL | `index.html`, `about.html` | Video placeholder |

### Contact page — Google Maps:
Replace the map placeholder in `contact.html` with:
```html
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE_HERE"
  width="100%" height="400"
  style="border:0;display:block;"
  allowfullscreen="" loading="lazy">
</iframe>
```
Get the embed code from Google Maps by searching for the address and clicking Share → Embed a map.

---

## ⚙️ CONTACT FORM — MAKING IT SEND REAL EMAILS

Currently the contact forms show an alert when submitted. To make them send real emails, you need one of these:

**Option 1 — Formspree (easiest, free):**
1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a form and get your form endpoint URL
3. In `contact.html`, change each form's submit button to use Formspree:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
  <!-- form fields here -->
  <button type="submit" class="btn-primary">Send Message</button>
</form>
```

**Option 2 — EmailJS (no backend needed):**
1. Go to [emailjs.com](https://emailjs.com)
2. Follow their setup guide for HTML forms

**Option 3 — Backend/CMS integration:**
Connect to a backend server (PHP, Node.js, etc.) — recommended when the CMS is built.

---

## 🖥️ CMS (CONTENT MANAGEMENT SYSTEM) — NEXT STEPS

A separate admin panel will be built that connects to this website so staff can:
- Update homepage hero slider (text + images)
- Add/edit news articles
- Update programmes
- Edit team members
- Change contact details

The CMS will be a separate login portal (e.g. `admin.yourwebsite.com`) invisible to public visitors. Changes made in the CMS will reflect live on the website.

**Recommended approach:** Build on a platform like:
- **WordPress** (easiest for non-technical staff)
- **Strapi + Next.js** (modern, more control)
- **Custom PHP/Node.js admin panel** (fully bespoke)

---

## 🔧 GOING LIVE — HOSTING

To put this website online:

1. **Buy a domain** — e.g. `sustainability.nbu.edu.ng` (subdomain of main NBU site)
2. **Choose hosting** — Recommended: Netlify (free), Vercel (free), or shared hosting
3. **Upload files** — Upload the entire unzipped folder to hosting
4. **Point domain** — Connect your domain to the hosting provider

**Netlify (recommended, free):**
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the unzipped folder
3. Get a live URL instantly
4. Connect your custom domain

---

## 📁 FILE STRUCTURE

```
nbu-sustainability-website/
├── index.html          ← Homepage
├── about.html          ← About page
├── programmes.html     ← Programmes page
├── research.html       ← Research page
├── news.html           ← News page
├── contact.html        ← Contact page
├── style.css           ← Shared styles
├── shared.js           ← Shared nav + footer
├── nbu-logo.webp       ← NBU Official Logo ✅
├── prme-logo.svg       ← PRME Logo ✅
├── README.md           ← This file
└── images/             ← Place all your photos here
    ├── hero-1.jpg      ← Add these
    ├── hero-2.jpg
    ├── hero-3.jpg
    └── ... (see full list above)
```

---

## 📞 SUPPORT

For technical questions about this website build, refer back to the project conversation.

For NBU Centre enquiries:
- **Dr. Marshall Ekpete** — Acting Director
- **Phone:** +234 806 504 6000
- **Email:** info@nbu.edu.ng
- **Website:** www.nbu.edu.ng

---

*Built for the NBU Centre for Sustainability, Research & Innovation — Nigerian British University*
*...advancing the frontiers of sustainable futures*
