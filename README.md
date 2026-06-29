# NOVA Commerce

NOVA is a full-stack, design-led ecommerce experience rebuilt from the original shop prototype. It pairs a premium responsive React storefront with a hardened Express/MongoDB API and a development-safe demo catalog.

## Highlights

- Editorial homepage and fully responsive navigation
- Search, category and price filters, sorting, and paginated catalog
- Persistent shopping bag with quantity management and delivery progress
- Persistent wishlist and quick-add interactions
- Light and dark themes with reduced-motion support
- Account signup/login with secure password hashing and signed sessions
- Loading skeletons, empty states, route-level lazy loading, toasts, and error recovery
- Paginated, projected, and cached product API responses
- Input validation, sanitization, rate limits, CORS allowlist, security headers, and centralized errors
- MongoDB in production with an automatic in-memory demo catalog for local development

## Project structure

```text
frontend/                React 18 storefront
  src/components/        Reusable layout, product, auth, and feedback UI
  src/context/           Persistent cart, wishlist, theme, and account state
  src/pages/             Lazy-loaded application routes
  src/service/           Configured API client and development fallback
backend/                 Express REST API
  controller/            HTTP request/response handlers
  services/              Query and domain logic
  middleware/            Validation, security, and error handling
  model/                 Indexed Mongoose schemas
  routes/                Resource routes
```

## Local setup

Requirements: Node.js 18+ and npm. MongoDB is optional for development.

1. Install dependencies:

   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

2. Copy `backend/.env.example` to `backend/.env` and `frontend/.env.example` to `frontend/.env`.

3. For persistent accounts/products, set `MONGODB_URI` and a long random `AUTH_SECRET` in `backend/.env`. Without MongoDB, the API intentionally uses the bundled demo catalog.

4. Start the API and storefront in separate terminals:

   ```bash
   cd backend && npm run dev
   cd frontend && npm start
   ```

5. Open `http://localhost:3000`. API health is at `http://localhost:8000/api/health`.

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Runtime and database status |
| `GET` | `/api/products` | Paginated catalog with search, category, price, and sort parameters |
| `GET` | `/api/products/:id` | Product detail |
| `POST` | `/api/auth/signup` | Create an account |
| `POST` | `/api/auth/login` | Authenticate an account |

## Validation

```bash
cd frontend && npm test -- --watchAll=false
cd frontend && npm run build
cd backend && npm run check
```

## Screenshots

Release screenshot placeholders:

- `docs/screenshots/home-desktop.png`
- `docs/screenshots/catalog-mobile.png`
- `docs/screenshots/product-detail.png`
- `docs/screenshots/dark-mode.png`

## Deployment

Deploy `frontend/build` to a static host and `backend` to a Node.js host.

- Set `NODE_ENV=production`, `MONGODB_URI`, `AUTH_SECRET`, and `CLIENT_ORIGIN` on the API host.
- Set `REACT_APP_API_URL=https://your-api.example.com/api` before building the frontend.
- Serve both applications over HTTPS.
- Never commit `.env`; only `.env.example` files are tracked.
- For horizontally scaled APIs, use Redis or edge rate limiting instead of the built-in single-process rate-limit store.
