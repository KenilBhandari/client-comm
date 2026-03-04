# Client Comm

Client Comm is a React + TypeScript storefront dashboard that lets users register, sign in, browse products, manage a cart, and update their profile. It uses a clean, dashboard-style UI with protected routes and localStorage-backed session handling.

## Features
- Email/password registration and login with a 5-minute session timer
- Protected app shell with navigation and responsive layout
- Product discovery with infinite scroll, search, and detail modal
- Cart management with quantity controls, subtotal, and persistence
- Profile updates for name, email, and password

## Tech Stack
- React 19.2.4 + TypeScript
- Vite 7
- React Router 7.13.1
- Tailwind CSS v4
- Lucide React icons

## Getting Started
1. Install dependencies.
2. Start the dev server.

```bash
npm install
npm run dev
```

## Scripts
- `npm run dev` Start the Vite dev server
- `npm run build` Type-check and build for production

## Routes
- `/` Redirects to `/dashboard` when authenticated, otherwise `/login`
- `/login` Public sign-in page
- `/register` Public registration page
- `/dashboard` Authenticated overview with quick actions
- `/products` Product listing with search and infinite scroll
- `/cart` Cart review and checkout summary
- `/profile` Account details and updates

## Data and Storage
Products are fetched from `https://dummyjson.com/products` with infinite scrolling effect.

Local storage keys used by the app:
- `users` Registered users
- `session` Active session (expires in 5 minutes)
- `cart` Cart contents

## Project Structure
- `src/App.tsx` Route definitions
- `src/main.tsx` App providers and router setup
- `src/context/AuthContext.tsx` Auth state, session timer, and profile updates
- `src/context/CartContext.tsx` Cart state and persistence
- `src/context/AppContext.tsx` Product cache for infinite scroll
- `src/pages` App pages
- `src/components/UI` Reusable UI elements

## Notes
- This is a front-end only demo. Auth and cart data are stored in the browser.
- Currency is displayed in INR (₹).
