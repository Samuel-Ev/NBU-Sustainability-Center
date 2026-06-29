# NBU Centre for Sustainability, Research & Innovation

**Official website for the NBU Centre for Sustainability, Research & Innovation, Nigerian British University.**

*...advancing the frontiers of sustainable futures.*

---

## Overview

This repository contains the complete, production-ready website for the Centre. It is a static site — pure HTML, CSS and vanilla JavaScript, with no build step, no backend dependency, and no server-side requirements. It can be deployed as-is to any static hosting provider.

The site is built around a clear brand system: NBU red as the dominant identity colour, sustainability green as an accent, and a warm light-ash neutral palette in place of heavy dark sections. Typography pairs Cormorant Garamond for headings with Outfit for body text, and Lucide for all interface icons.

---

## Pages

| File | Purpose |
|---|---|
| `index.html` | Homepage — hero slider, What We Do teaser, initiatives, news, SDG alignment |
| `about.html` | About the Centre — vision, mission, core values, team, SDG commitment |
| `programmes.html` | What We Do — the Centre's four pillars, each with a detail popup |
| `research.html` | Research & Innovation |
| `initiatives.html` | Flagship initiatives — Pre-University Summer Camp, YSLI |
| `news.html` | News & upcoming programmes, with detail popups and a newsletter signup |
| `contact.html` | Contact form, partnership enquiries, location and team contact details |

## Shared infrastructure

| File | Purpose |
|---|---|
| `style.css` | Global design system — colour variables, typography, layout, components |
| `shared.js` | Injected navigation bar, sidebar, footer, search, and shared interactive behaviour |
| `images/` | All photography, illustrations and logos used across the site |
| `nbu-logo.webp` / `prme-logo.svg` | Institutional logos, displayed in the navigation bar |

---

## Features

- **Floating navigation bar** with a "What We Do" dropdown, integrated search, and a slide-out side menu
- **Hero image slider** with three rotating slides, auto-advance, and manual controls
- **Detail popups** across News, About (team), and What We Do — each opens a side-by-side photo-and-text modal
- **Confirmation modals** on every form submission (contact, partnership enquiry, newsletter) in place of native browser alerts
- **Fully responsive** across desktop, tablet and mobile, with a dedicated mobile navigation pattern
- **Cross-linked content** — navigation, sidebar and homepage teasers deep-link directly into the relevant popup on the destination page
- **Real institutional content** throughout: Centre mission and objectives, UN SDG alignment, Dr. Marshall Ekpete's profile, and the Pre-University Summer Camp and YSLI initiatives

---

## Technical notes

- No package manager, build tool, or framework — open any `.html` file directly, or serve the folder with any static file server
- Icons are rendered via [Lucide](https://lucide.dev), pinned to a fixed version (`0.469.0`) and loaded from a CDN at runtime
- Fonts (Cormorant Garamond, Outfit, Libre Baskerville) are loaded from Google Fonts at runtime
- An internet connection is required on first load for fonts and icons; all other assets are self-hosted
- Contact and newsletter forms currently surface a confirmation modal on submission. Wiring them to deliver real email requires connecting a form backend (e.g. Formspree, EmailJS, or a custom endpoint)

---

## Project structure

```
nbu_v3/
├── index.html
├── about.html
├── programmes.html
├── research.html
├── initiatives.html
├── news.html
├── contact.html
├── style.css
├── shared.js
├── nbu-logo.webp
├── prme-logo.svg
├── README.md
└── images/
```

---

## Contact

**Dr. Marshall Ekpete** — Acting Director, NBU Centre for Sustainability, Research & Innovation
Phone: +234 806 504 6000
Email: info@nbu.edu.ng
Web: www.nbu.edu.ng

Kilometre 10, Port Harcourt/Aba Express Way, Asa, Abia State, Nigeria

---

*NBU Centre for Sustainability, Research & Innovation — Nigerian British University*