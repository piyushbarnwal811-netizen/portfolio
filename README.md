# Piyush Kumar Barnwal Portfolio (React + Vite)

Premium personal portfolio for internships, placements, and software engineering opportunities.

## Tech Stack
- React + Vite
- Tailwind CSS
- Framer Motion
- React Icons

## Features
- Dark modern glassmorphism theme
- Dark/Light mode toggle
- Animated hero + typing effect
- Background particle animation
- Scroll progress bar
- Custom cursor glow
- Loading screen
- Responsive sections and reusable components
- SEO-friendly meta tags
- Contact form with client-side validation

## Project Structure
```text
portfolio/
  public/
    resume.pdf
  src/
    components/
    data/
    sections/
    App.jsx
    index.css
    main.jsx
  index.html
  package.json
  postcss.config.js
  tailwind.config.js
  vite.config.js
```

## Installation
1. Install dependencies:
```bash
npm install
```
2. Start development server:
```bash
npm run dev
```
3. Build for production:
```bash
npm run build
```
4. Preview build:
```bash
npm run preview
```

## Deployment Guide

### Deploy on Vercel
1. Push code to GitHub.
2. Go to Vercel and import the repository.
3. Framework preset: `Vite`.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click deploy.

### Deploy on Netlify
1. Push code to GitHub.
2. Go to Netlify and create new project from Git.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click deploy.

## Personalization
- Update project links in `src/data/portfolioData.js`
- Replace `public/resume.pdf` with your real resume PDF
- Update social/contact links in `src/sections/Contact.jsx` and `src/sections/Footer.jsx`
