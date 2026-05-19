# Akhilandeswari Battineni — Portfolio

Multi-page React portfolio with React Router. Dark, professional aesthetic.

## 📁 Project Structure

```
akhila-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── index.js        ← React entry point
│   └── App.jsx         ← All pages & components
├── package.json
└── README.md
```

## 🚀 Quick Start

**Prerequisites:** Node.js 16+ installed ([nodejs.org](https://nodejs.org))

```bash
# 1. Navigate into the project folder
cd akhila-portfolio

# 2. Install dependencies (one time)
npm install

# 3. Start the dev server
npm start
```

Opens at **http://localhost:3000** in your browser.

## 📄 Pages & Routes

| Page       | Route        | Content                                      |
|------------|--------------|----------------------------------------------|
| Home       | `/`          | Hero, stats, quick-nav cards                 |
| Skills     | `/skills`    | 8 skill categories + education callout       |
| Experience | `/experience`| Tabbed PNC Bank / Trigent detail + timeline  |
| Projects   | `/projects`  | Expandable project cards with full tech stacks |
| Contact    | `/contact`   | Email / phone / LinkedIn + availability status |

## 🏗️ Build for Production

```bash
npm run build
```

Outputs a static site to the `build/` folder — ready to deploy on Vercel, Netlify, GitHub Pages, etc.

## ⚡ Deploy to Vercel (free, easiest)

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → Import project
3. Vercel auto-detects Create React App — hit Deploy

## ✏️ Customise

All content (skills, experience bullets, projects, contact info) lives at the top of `src/App.jsx` in plain JS objects — easy to edit without touching any JSX.
