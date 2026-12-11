# Hemant — Developer & Designer Portfolio

A modern portfolio application built with **React**, **Vite**, and **React Router**, featuring a modular component architecture and a centralized data store for rapid customization and future redesigns.

## Tech Stack

- **Frontend:** React 18, React Router v6
- **Build Tool:** Vite 6
- **Runtime / Tooling:** Node.js & npm

## Project Structure

```
portfolio practice/
├── public/                       # Static public assets
│   ├── hemant.jpg                # Profile picture
│   └── logo.png                  # Brand logo & favicon
├── src/
│   ├── assets/
│   │   └── css/
│   │       ├── webflow.css       # Base layout utilities
│   │       └── style.css         # Custom styles
│   ├── components/               # Reusable UI components
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js      # Centralized portfolio data & credentials
│   ├── pages/                    # Page views
│   │   ├── Home.jsx
│   │   ├── Projects.jsx
│   │   ├── Process.jsx
│   │   ├── Career.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   ├── App.jsx                   # Routes & layout wrapper
│   ├── index.css                 # Global styles & animations
│   └── main.jsx                  # Application entry point
├── .gitignore                    # Excludes node_modules, dist, env & editor files
├── index.html                    # Vite HTML entry point
├── package.json
└── vite.config.js
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

> **Windows PowerShell tip:** If `npm` is blocked by execution policy, use `npm.cmd run dev` or enable scripts once with `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`.
