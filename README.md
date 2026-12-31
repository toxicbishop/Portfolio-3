# Pranav Arun — Personal Portfolio

[![Deploy](https://github.com/toxicbishop/Portfolio-3/actions/workflows/pages.yml/badge.svg?branch=master)](https://github.com/toxicbishop/Portfolio-3/actions/workflows/pages.yml)
[![Live Site](https://img.shields.io/badge/Live-pranavarun.me-ffd93d?logo=googlechrome&logoColor=black)](https://pranavarun.me/)
[![Terminal](https://img.shields.io/badge/Terminal-terminal.html-66d9ef?logo=gnubash&logoColor=black)](https://pranavarun.me/terminal.html)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?logo=leaflet&logoColor=white)
![p5.js](https://img.shields.io/badge/p5.js-ED225D?logo=p5dotjs&logoColor=white)
[![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-222222?logo=githubpages&logoColor=white)](https://pranavarun.me/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A **neo-brutalist personal portfolio** and interactive terminal experience built with vanilla HTML, CSS, and JavaScript. No frameworks, no build step, deployed with custom domain and HTTPS.

![Pranav Arun Portfolio Preview](image/og-portfolio.png)

---

## Overview

This repository powers [pranavarun.me](https://pranavarun.me/) — a fast, zero-build static portfolio designed with a bold **neo-brutalist** aesthetic (thick borders, hard offset shadows, high-contrast color tokens, and tactile motion). It pairs a visual portfolio homepage with an interactive [terminal mode](https://pranavarun.me/terminal.html), custom `404` page, and complete SEO / AI-crawler metadata.

## Key Features

- **Filterable Project Showcase** — 12 featured projects with instant client-side category filtering (`All`, `Full-Stack`, `AI / ML`, `Systems`, `Mobile`).
- **Interactive Career Journey** — Book-flip timeline integrated with an interactive **Leaflet.js** map for location navigation.
- **Scroll-Driven Visual Polish** — SVG paper-tear section dividers, highlighter animations, matrix-style greeting scramble, and gravity-driven hero icons.
- **Light & Dark Theme Support** — Persistent theme preference via `localStorage`, shared consistently across `index.html` and `404.html`.
- **Optimized Media** — Lightweight looping `WebM` (VP9 alpha) and `MP4` (H.264) videos replacing the original 2.1 MB animated coffee GIF.
- **Custom 404 Page** — Branded neo-brutalist error page served at root paths on GitHub Pages.
- **DevTools Easter Egg** — Hidden browser console interaction powered by [easter-egg.js](easter-egg.js).
- **SEO & AI Discovery** — Open Graph and Twitter Cards (`1200×630` previews), canonical URLs, JSON-LD `Person` schema, `robots.txt`, image-extended `sitemap.xml`, and [`llms.txt`](llms.txt).

## Terminal Mode

Explore an interactive command-line version of the portfolio at [pranavarun.me/terminal.html](https://pranavarun.me/terminal.html).

![Interactive Terminal Preview](image/og-terminal.png)

- Built-in commands (`help`, `about`, `skills`, `projects`, `hackathons`, `experience`, `education`, `certifications`, `contact`, `matrix`, `weather`, `game`)
- Multiple color themes (**Default**, **Dracula**, **Solarized**, **Nord**)
- Horizontal and vertical split panes (`Ctrl+Shift+H` / `Ctrl+Shift+V`)
- Command history (`↑` / `↓`), tab autocompletion, and a virtual filesystem
- Built-in Snake mini-game powered by **p5.js**

## Screenshots

| About Section | Contact & Footer |
| :---: | :---: |
| ![About Section](image/screenshots/aboutme.png) | ![Contact and Footer](image/screenshots/projects.png) |

## Design System

### Color Tokens

| Role | Variable | Value | Usage |
| :--- | :--- | :--- | :--- |
| Primary Accent | `--yellow` | `#ffd93d` | CTAs, loader, active filters |
| Code / Secondary | `--cyan` | `#66d9ef` | Terminal links, highlights |
| Accent Pink | `--pink` | `#ff6b9d` | Secondary highlights, hover states |
| Mint Accent | `--accent` | `#a8e6cf` | Tags, dark-mode borders |
| Structural Border | `--border` | `#000000` | Thick borders & offset shadows (`#a8e6cf` in dark mode) |

### Typography

- **Space Grotesk** — Headings and primary body copy
- **Space Mono** — Metadata, filters, tags, and code accents
- **Caveat** — Handwritten annotations and tape labels
- **Fira Code** — Terminal interface

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── pages.yml             # GitHub Actions Pages deployment workflow
├── image/
│   ├── og-portfolio.png          # 1200×630 Open Graph preview (home)
│   ├── og-terminal.png           # 1200×630 Open Graph preview (terminal)
│   ├── profile-avatar.png        # Hero avatar
│   ├── arrow.png                 # Decorative arrow graphic
│   ├── caffe-icon.webm           # Optimized looping video (VP9 alpha)
│   ├── caffe-icon.mp4            # H.264 video fallback
│   ├── caffe-icon.gif            # Original animated asset copy
│   └── screenshots/              # Portfolio section captures
├── index.html                    # Main neo-brutalist portfolio
├── neo-styles.css                # Main portfolio styles & theme system
├── terminal.html                 # Interactive terminal mode
├── styles.css                    # Terminal mode styles
├── script.js                     # Terminal engine, commands & virtual FS
├── easter-egg.js                 # DevTools console easter egg
├── 404.html                      # Custom neo-brutalist 404 page
├── favicon.svg                   # Site favicon
├── CNAME                         # Custom domain (pranavarun.me)
├── robots.txt                    # Crawler directives
├── sitemap.xml                   # XML sitemap with image metadata
├── llms.txt                      # Structured Markdown summary for LLMs
├── .nojekyll                     # Disables Jekyll processing on GitHub Pages
└── LICENSE                       # MIT License
```

## Tech Stack

- **Core:** Semantic HTML5, CSS3 (custom properties, responsive grid), vanilla ES6+ JavaScript
- **Libraries (CDN):** [Leaflet.js](https://leafletjs.com/) (interactive map), [p5.js](https://p5js.org/) (terminal Snake game), [Font Awesome](https://fontawesome.com/), [Google Fonts](https://fonts.google.com/)
- **Hosting & CI/CD:** GitHub Pages with custom domain (`pranavarun.me`), enforced HTTPS, and automated deployment via GitHub Actions

## Local Development

No build step or package manager required. Serve the repository root with any static HTTP server:

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then open `http://localhost:8000` (or `http://localhost:8000/terminal.html`).

## Deployment & Search Indexing

- Pushes to `master` automatically build and deploy to **GitHub Pages** via `.github/workflows/pages.yml`.
- Custom domain DNS is configured for `pranavarun.me` (with `www.pranavarun.me` redirecting via `301`) and HTTPS is enforced.
- Verified and indexed in **Google Search Console** and **Bing Webmaster Tools** using [sitemap.xml](sitemap.xml).

## License

Licensed under the **MIT License** — see [LICENSE](LICENSE) for full details.

---

<div align="center">
  Built by <a href="https://github.com/toxicbishop">Pranav Arun</a> · <a href="https://pranavarun.me/">pranavarun.me</a> · <a href="https://www.linkedin.com/in/pranav-arun">LinkedIn</a>
</div>
