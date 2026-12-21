# Hemant Panwar — Developer Portfolio

Personal software developer portfolio built with **React**, **Vite**, and **React Router**, hosted on **Cloudflare Pages**.

- **Live site:** [https://hemantpanwar.pages.dev](https://hemantpanwar.pages.dev)
- **GitHub:** [https://github.com/Hemantlohar/Portfolio](https://github.com/Hemantlohar/Portfolio)

## Tech Stack

- **Frontend:** React 18, React Router v6, Vite 6
- **Styling:** Vanilla CSS with custom design tokens (`tokens.css` & `global.css`)
- **Visuals & Motion:** Canvas 2D shadow typography hero, native WebGL1 liquid chrome shader (with Canvas 2D fallback), CSS 3D flip cards, `IntersectionObserver` scroll reveal
- **Contact Form:** Web3Forms API (client-side fetch with validation & honeypot)
- **Hosting:** Cloudflare Pages (static SPA with `_redirects` & `_headers`)

## Project Structure

```text
Portfolio/
├── public/
│   ├── _headers                  # Security & immutable asset caching headers
│   ├── _redirects                # Cloudflare Pages SPA fallback rewrite
│   ├── hemant.jpeg               # Profile portrait (blended dynamically in hero)
│   ├── logo.png                  # Favicon
│   ├── logo.webp                 # Navbar logo
│   ├── og-image.png              # 1200x630 Open Graph preview image
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── ErrorBoundary.jsx
│   │   ├── Footer.jsx
│   │   ├── Icons.jsx
│   │   ├── LiquidMetalSculpture.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ShadowWorldHero.jsx
│   │   └── SkillFlipCard.jsx
│   ├── data/
│   │   └── portfolioData.js      # Single source of truth for site content
│   ├── hooks/
│   │   ├── useDocumentTitle.js
│   │   └── useScrollReveal.js
│   ├── lib/
│   │   ├── portraitCutout.js     # White backdrop flood-fill helper
│   │   └── shadowArchitecture.js # Extruded name shadow renderer
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Career.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── Process.jsx
│   │   ├── ProjectDetail.jsx
│   │   └── Projects.jsx
│   ├── styles/
│   │   ├── tokens.css
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

## Local Development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs to dist/
npm run preview   # preview the production build locally
```

*(On Windows PowerShell, use `npm.cmd` if `npm` is blocked by execution policy.)*

## Contact Form Setup

1. Get a free access key at [web3forms.com](https://web3forms.com).
2. Copy `.env.example` to `.env.local` and set:
   ```env
   VITE_WEB3FORMS_ACCESS_KEY=your_access_key
   ```
3. Add the same variable in Cloudflare Pages under **Settings → Environment variables**.

## Adding a New Project

Open `src/data/portfolioData.js` and append an entry to `projects`:

```js
{
  id: "my-new-project",
  title: "My New Project",
  category: "Full-Stack Web App",
  filterCategories: ["Full-Stack / Web"],
  language: "TypeScript",
  visibility: "Public",
  description: "Short summary shown on the card and detail header.",
  overview: "Longer write-up shown on the project detail page.",
  highlights: [
    "Key technical detail or outcome",
    "Another concrete detail"
  ],
  tags: ["React", "FastAPI"],
  githubUrl: "https://github.com/Hemantlohar/my-new-project",
  liveUrl: "",   // optional
  image: "",     // optional — e.g. "/projects/my-app.webp"
  link: "https://github.com/Hemantlohar/my-new-project"
}
```

It automatically appears on `/projects` (with filtering) and gets its own `/projects/my-new-project` page. Optionally add its `<url>` entry to `public/sitemap.xml`.

## Cloudflare Pages Settings

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variables:** `VITE_WEB3FORMS_ACCESS_KEY`, `NODE_VERSION=22`
