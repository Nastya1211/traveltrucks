# 🚐 TravelTrucks

A campervan rental web application built with Next.js (App Router) and TypeScript. Users can explore the catalog of available vehicles, narrow down results with multi-criteria filters, load additional listings on demand, inspect individual camper specs with photo galleries and reviews, and submit booking inquiries.

**Live Application:** [https://traveltrucks-lime.vercel.app/](https://traveltrucks-lime.vercel.app/)  
**Repository:** [https://github.com/Nastya1211/traveltrucks](https://github.com/Nastya1211/traveltrucks)

---

## Core Functionality

- **Landing Page (`/`)** — introductory hero screen (`hero.jpg`) with direct navigation to the vehicle catalog.
- **Catalog & Filtering (`/catalog`)** — fetches camper listings from the backend API, supports filtering by location, body form, engine type, and transmission, provides one-click filter reset, and renders a dedicated empty state (`no-campers.svg`) when no vehicles match the selected criteria.
- **Progressive Loading** — loads extra camper cards incrementally via the custom `useCampers` hook powered by TanStack Query.
- **Camper Details (`/catalog/[camperId]`)** — displays full vehicle specifications (`CamperInfo`), an interactive photo gallery (`CamperGallery` built with Swiper), customer ratings and reviews (`Rating`, `Reviews`), and a route-level loading indicator (`loading.tsx`).
- **Booking Form (`BookingForm`)** — validates user input with Formik and Yup, submits booking requests via Axios, and displays toast feedback using React Hot Toast.

---

## Tech Stack

- **Next.js 16.4.6** & **React 19.3.0** — App Router architecture, server and client components
- **TypeScript 5** — static type safety across API models and UI components (`src/types/camper.ts`)
- **@tanstack/react-query** — server-state caching and paginated queries (`Providers.tsx`, `useCampers.ts`)
- **Axios** — HTTP client for backend communication (`src/lib/api.ts`)
- **Formik** & **Yup** — form state handling and schema-based validation
- **Swiper** — image gallery carousel
- **React Hot Toast** — non-blocking status notifications
- **CSS Modules** — component-scoped stylesheets (`*.module.css`)
- **ESLint** — static code analysis and linting

---

## Project Structure

```text
traveltrucks/
├── public/
│   ├── img/
│   │   └── hero.jpg
│   └── svg/
│       ├── no-campers.svg
│       └── sprite.svg
├── src/
│   ├── app/
│   │   ├── catalog/
│   │   │   ├── [camperId]/
│   │   │   │   ├── loading.tsx
│   │   │   │   ├── page.module.css
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.module.css
│   │   └── page.tsx
│   ├── components/
│   │   ├── BookingForm/
│   │   ├── CamperCard/
│   │   ├── CamperGallery/
│   │   ├── CamperInfo/
│   │   ├── CatalogContent/
│   │   ├── Filters/
│   │   ├── Header/
│   │   ├── Icon/
│   │   ├── Loader/
│   │   ├── Providers/
│   │   ├── Rating/
│   │   └── Reviews/
│   ├── hooks/
│   │   └── useCampers.ts
│   ├── lib/
│   │   ├── api.ts
│   │   └── constants.ts
│   └── types/
│       └── camper.ts
├── .env.example
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```
