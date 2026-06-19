# TrendyToons Website

Marketing site for [TrendyToons](https://youtube.com/@trendytoonss) — a kids animation YouTube channel. Built for two audiences:

- **Animators** who want to apply and join the team
- **Brands** looking to collaborate on sponsorships and campaigns

## Tech Stack

- [Qwik](https://qwik.dev/) + Qwik City
- TypeScript
- Tailwind CSS
- [Lucide](https://lucide.dev/) icons
- Docker + nginx (production)

## Getting Started

### Prerequisites

- Node.js 18.17+

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Production Build

```bash
npm run build
npm run preview
```

## Docker

Build and run with Docker Compose:

```bash
docker compose up --build
```

The site will be available at [http://localhost:8080](http://localhost:8080).

Or build the image manually:

```bash
docker build -t trendytoons-site .
docker run -p 8080:80 trendytoons-site
```

## Contact

- **Email:** [contact@trendytoons.net](mailto:contact@trendytoons.net)
- **YouTube:** [@trendytoonss](https://youtube.com/@trendytoonss)

## Project Structure

```
src/
├── components/     # UI sections (Hero, About, Animators, Brands, etc.)
├── routes/         # Qwik City pages
├── constants.ts      # Shared config (email, URLs)
└── global.css        # Tailwind + custom styles
```
