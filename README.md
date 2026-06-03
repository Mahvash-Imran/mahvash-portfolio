# Mahvash Imran — Portfolio

A dark, animated personal portfolio site built with React.

## Getting Started

```bash
npm install
npm start
```

## Build

```bash
npm run build
```

## Folder Structure

```
mahvash-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Cursor.jsx/css       Custom animated cursor
│   │   ├── Navbar.jsx/css       Sticky nav + glassmorphism on scroll
│   │   ├── Hero.jsx/css         Canvas particles + typewriter effect
│   │   ├── Experience.jsx/css   Vertical timeline
│   │   ├── Projects.jsx/css     Filterable projects grid
│   │   ├── Skills.jsx/css       Tech stack pills with icons
│   │   ├── Education.jsx/css    Education / certs / achievements
│   │   ├── Contact.jsx/css      Contact cards + mailto form
│   │   ├── Footer.jsx/css
│   │   └── ScrollTop.jsx/css
│   ├── data/
│   │   └── portfolio.js         ← ALL content lives here
│   ├── App.js
│   └── index.css                Global design tokens + animations
├── package.json
├── vercel.json
└── README.md
```

## Animation Breakdown

| Effect | File | Technique |
|---|---|---|
| Custom cursor + ring | Cursor.jsx | requestAnimationFrame lerp |
| Particle network | Hero.jsx | HTML5 Canvas |
| Typewriter text | Hero.jsx | useState timers |
| Scroll reveal (fade up) | All sections | IntersectionObserver + CSS transition |
| Stagger delays | Cards | transitionDelay inline style |
| Hover lift/glow | Cards | CSS transform + box-shadow |
| Navbar glassmorphism | Navbar.jsx | backdrop-filter on scroll |
| Pulse dot | Hero badge | CSS @keyframes pulse-ring |

## Deploy to Vercel

1. Push to GitHub
2. Import repo at vercel.com
3. Framework: Create React App (auto-detected)
4. Click Deploy

## Deploy to GitHub Pages

Add to package.json:
  "homepage": "https://Mahvash-Imran.github.io/mahvash-portfolio"
  "predeploy": "npm run build"
  "deploy": "gh-pages -d build"

Then: npm install --save-dev gh-pages && npm run deploy

## Customising Content

Edit src/data/portfolio.js to change all text, projects, skills, experience.
To add real screenshots, drop images in public/images/ and reference them in Projects.jsx.
