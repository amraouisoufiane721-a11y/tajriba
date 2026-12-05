# Kestrel Studio — Static Website

A lightweight, responsive, pure **HTML, CSS, and JavaScript** demo website built for instant deployment on **GitHub** and **Vercel**. No backend, database, API keys, or build step required.

## Project Structure

```text
kestrel-studio/
├── index.html
├── styles.css
├── script.js
├── vercel.json
├── README.md
└── assets/
    ├── favicon.svg
    └── images/
        ├── hero-studio.jpg
        ├── about-workspace.jpg
        ├── project-nordbank.jpg
        ├── project-lindholm.jpg
        ├── project-veloce.jpg
        └── project-skagen.jpg
```

## Features

- Semantic HTML5 structure with skip link, landmarks, and WCAG AA contrast
- Responsive layout tested for mobile, tablet, and desktop viewports
- Sticky top navigation bar with active section tracking and mobile drawer menu
- Asymmetric 12-column services bento grid
- Interactive portfolio category filter (`All Work`, `Product`, `Brand`, `Engineering`)
- Accessible case study modal with keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`, focus trap)
- Client-side validated contact form with live character counter and confirmation state
- One-click email copy helper with Clipboard API fallback
- `prefers-reduced-motion` support and resilient image fallback styling

## Local Preview

Open `index.html` directly in your browser, or run any local static server from the project folder:

```bash
# Python 3
python3 -m http.server 8080

# Node.js
npx serve .
```

Then visit `http://localhost:8080` (or the URL shown in your terminal).

## Deploy to Vercel via GitHub

1. Create a new repository on [github.com/new](https://github.com/new).
2. Upload all files while preserving the `assets/images/` folder structure.
3. Log in to [vercel.com](https://vercel.com) and click **Add New → Project**.
4. Import your GitHub repository.
5. Leave **Framework Preset** as **Other**, **Build Command** empty, and **Output Directory** empty (or `.`).
6. Click **Deploy**. Vercel publishes your live public HTTPS URL automatically.

## Connecting the Contact Form (Optional)

The included contact form validates entries locally in the browser. To receive real email submissions without writing a backend, point `<form>` to a static form provider such as **Formspree** or **Web3Forms**.
