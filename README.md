# 🚐 TravelTrucks

A campervan rental web application built with Next.js (App Router) and TypeScript. Users can explore the catalog of available vehicles, narrow down results with filters, load more listings on demand, inspect camper specs with a photo gallery and reviews, and send a booking request.

**Live demo:** https://traveltrucks-lime.vercel.app/
**Repository:** https://github.com/Nastya1211/traveltrucks

## Features

- **Home page (`/`)**: hero banner with a "View Now" button that leads to the catalog.
- **Catalog (`/catalog`)**: camper list fetched from the backend; filtering by location, camper form, engine and transmission (one value per group); "Clear filters" button; empty state when nothing matches.
- **Load more**: 4 more cards are loaded per click with `useInfiniteQuery` (TanStack Query), respecting the active filters.
- **Camper details (`/catalog/[camperId]`)**: opens in a new tab; full specifications, Swiper gallery with thumbnails, reviews with five-star ratings, route-level loader.
- **Booking form**: Formik + Yup validation, request sent to the backend, success/error toast notifications.
- **Responsive layout**: desktop, tablet and mobile.
- **SVG sprite**: main icons are served from a single `public/svg/sprite.svg` via the `Icon` component.

## Tech stack

- Next.js (App Router), React, TypeScript
- TanStack Query, Axios
- Formik, Yup
- Swiper, React Hot Toast
- React Icons (menu icons)
- CSS Modules
- ESLint

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
git clone https://github.com/Nastya1211/traveltrucks.git
cd traveltrucks
npm install
```

### Environment variables

Create a `.env` file in the project root based on `.env.example`:

```bash
cp .env.example .env
```

| Variable              | Description                                               |
| --------------------- | --------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | Base URL of the backend: `https://campers-api.goit.study` |

### Run

```bash
npm run dev      # development server at http://localhost:3000
npm run build    # production build
npm run start    # run the production build
npm run lint     # lint the code
```

## API

Backend: https://campers-api.goit.study

| Method | Endpoint                               | Purpose                                       |
| ------ | -------------------------------------- | --------------------------------------------- |
| GET    | `/campers`                             | list with `page`, `perPage` and filter params |
| GET    | `/campers/{camperId}`                  | single camper with gallery                    |
| GET    | `/campers/{camperId}/reviews`          | camper reviews                                |
| POST   | `/campers/{camperId}/booking-requests` | create a booking request (`name`, `email`)    |

## Project structure

```
traveltrucks/
├── public/
│   ├── img/hero.jpg
│   └── svg/
│       ├── no-campers.svg
│       └── sprite.svg
├── src/
│   ├── app/
│   │   ├── catalog/
│   │   │   ├── [camperId]/ (page.tsx, loading.tsx, page.module.css)
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/   BookingForm, CamperCard, CamperGallery, CamperInfo,
│   │                 CatalogContent, Filters, Header, Icon, Loader,
│   │                 Providers, Rating, Reviews
│   ├── hooks/        useCampers.ts
│   ├── lib/          api.ts, constants.ts
│   └── types/        camper.ts
├── .env.example
├── next.config.ts
└── package.json
```

## Author

**Anastasiia Semirenko**
GitHub: [@Nastya1211](https://github.com/Nastya1211)
