 # OpsEdge Consulting — Marketing Site (Vite + React + Tailwind)

 This repository contains a polished marketing website for OpsEdge Consulting LLC — a boutique operations excellence and supply chain consultancy. The site is built with Vite, React (TypeScript JSX), Tailwind CSS, and Framer Motion for subtle UI animations. It includes sections for hero, services, insights, case studies, FAQ, leadership (founder), and CTAs.

 ## Features

 - Responsive landing/homepage with animated hero and stats
 - Services grid with micro-interactions and outcome-oriented copy
 - Leadership / Founder section integrating CEO imagery and bio
 - Insights (blog) previews with curated visuals
 - Accessible, semantic structure and Tailwind-driven utility styles
 - Lightweight, production-ready Vite configuration for fast dev builds

 ## Quick start

 1. Install dependencies

 ```powershell
 npm install
 ```

 2. Run the dev server (hot-reload)

 ```powershell
 npm run dev
 ```

 3. Build for production

 ```powershell
 npm run build
 ```

 4. Preview the production build locally

 ```powershell
 npm run preview
 ```

 ## Project structure

 - `index.html` — app entry
 - `src/` — React source files
	 - `App.tsx` — main layout and page composition
	 - `index.tsx` — client bootstrap
	 - `index.css` — Tailwind + custom utilities and animations
	 - `components/` — modular UI components (Navbar, Hero, Services, Founder, Insights, etc.)
	 - `assets/` — images and logo (place real logo and CEO photo here)

 ## Branding and assets

 - Replace `src/assets/opsedge-logo.svg` with the official logo (or a `webp`/`png` file with the same name).
 - Replace `src/assets/jesse-thalin.png` (or `OpsEdge-CEO.png`) with the high-resolution CEO portrait for best results.

 ## Development notes

 - Styling is implemented with Tailwind CSS configured in `tailwind.config.js`.
 - Animations are built with Framer Motion (`framer-motion`). Small motion utilities live alongside Tailwind utilities in `src/index.css`.
 - Article images in `Insights` currently use Unsplash Source URLs for quick visual previews. For production, consider replacing them with curated images in `src/assets/` for consistent caching and control.

 ## Recommended next steps

 - Add optimized assets (logo, CEO portrait) to `src/assets`.
 - Swap query-based Unsplash URLs with curated local images for the Insights thumbnails.
 - Optionally wire CTA buttons to your booking/contact flow (calendar link or contact form).

 ## Troubleshooting

 - If you see TypeScript or lint warnings, run `npm run lint` and follow the suggestions.
 - If images do not appear, confirm they exist at the expected paths in `src/assets`.

 ## License & attribution

 This project scaffold has been customized for OpsEdge Consulting. Replace any placeholder assets and text with your official brand assets and copy before publishing.
