# StockRacer Web

Marketing and legal website for StockRacer (stockracer.app) — a fantasy stock market drafting game.

## Tech Stack
- React 19, TypeScript, Vite
- React Router v7 (client-side routing)
- Tailwind CSS v4 (via @tailwindcss/vite plugin)
- yarn as package manager

## Commands
- `yarn dev` — start dev server
- `yarn build` — type-check + build to `dist/`
- `yarn preview` — preview production build
- `yarn lint` — run ESLint

## Design Theme ("Golden Cheetah")
- Cream background (#FFFCF5), gold accents (#E8C86D), dark brown text (#2D1810)
- Theme colors defined in `src/index.css` under `@theme`
- 18px border radius cards, pill badges, warm brown shadows

## Pages
- `/` — Landing page (hero, how it works, features, CTA)
- `/stocks` — Live stock prices table (Supabase query)
- `/insights` — Draft analytics (most picked stocks, sector breakdown via Supabase RPC)
- `/privacy` — Privacy Policy
- `/terms` — Terms of Service
- `/support` — Support, account deletion, FAQ
