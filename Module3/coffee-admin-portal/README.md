# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
/......

# Coffee R Us — E-Commerce Admin Portal

A React Single Page Application (SPA) built for store administrators to view, search, add, update, and delete coffee inventory.

## Component Hierarchy & State Flow
- `App` (`BrowserRouter` + `ProductProvider`)
  - `Navbar` (Navigation across all routes)
  - `Home` (`/`) — Consumes `storeInfo` and `products` from Context
  - `ProductList` (`/products`) — Uses `useState` & `useDebounce` for live filtering
    - `SearchBar` — Uses `useRef` to auto-focus input on mount
    - `ProductCard` — Displays product summary and links to detail view
  - `ProductDetail` (`/products/:id`) — Supports `PATCH` updates and `DELETE` removal
  - `AddProductForm` (`/add-product`) — Uses `useId` & `useState` to submit `POST` requests

## Features
- **Full CRUD Operations**: `GET`, `POST`, `PATCH`, and `DELETE` synced with `json-server`.
- **Custom & Standard Hooks**: `useFetch`, `useDebounce`, `useState`, `useEffect`, `useContext`, `useId`, and `useRef`.
- **Client-Side Routing**: 4 distinct routes with active navigation links.
- **Automated Testing**: Feature-by-feature test suite built with Vitest and React Testing Library.

## Setup & Usage Instructions
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the simulated backend (Terminal 1):
   ```bash
   npm run server
   ```
3. Start the frontend development server (Terminal 2):
   ```bash
   npm run dev
   ```
4. Run the test suite:
   ```bash
   npm test
   ```

## Known Limitations
- Relies on a local `json-server` instance (`http://localhost:3001`) for data persistence.
- Admin role authentication is simulated without login gating.
