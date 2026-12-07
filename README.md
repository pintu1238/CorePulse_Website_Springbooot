# COREPULSE

COREPULSE is a creatine storefront with a React shop and a Spring Boot API. The shop covers the home page, product pages, cart, checkout, account login, contact, and order tracking.

## Stack

| Part | Tech |
| --- | --- |
| Frontend | React 19, React Router 7, Vite 6 |
| Backend | Java 17, Spring Boot 3.3.5, Spring Data JPA |
| Database | H2 in memory (data resets when the API restarts) |
| Auth | BCrypt password hashes |

## Project layout

```
backend/     Spring Boot API
frontend/    React store
```

## Run it

Use two terminals. Start the API first, then the shop.

### API (port 8080)

Requirements: JDK 17 and Maven.

```powershell
cd backend
mvn -DskipTests package
java -jar target/corepulse-backend-1.0.0.jar
```

Check it with [http://localhost:8080/api/health](http://localhost:8080/api/health). A healthy server returns `{"status":"UP"}`.

On startup the API seeds six creatine products. Accounts, orders, newsletter signups, and contact messages live only in the in-memory database, so they disappear when the process stops.

### Shop (port 5173)

Requirements: Node.js 18 or newer.

```powershell
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Vite proxies `/api` to `http://localhost:8080`, so the shop and the API should run together.

Production build:

```powershell
cd frontend
npm run build
npm run preview
```

## Pages

| Path | Page |
| --- | --- |
| `/` | Home |
| `/collections/creatine-monohydrate` | Shop all |
| `/products/:slug` | Product |
| `/pages/best-sellers` | Best sellers |
| `/pages/offers` | Offers |
| `/pages/contact` | Contact |
| `/pages/track-order` | Track an order |
| `/account/login` | Register and log in |
| `/cart` | Cart |
| `/checkout` | Checkout |

## API

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/products` | Catalog. Optional filters: `category`, `q`, `bestseller`, `offer` |
| `GET` | `/api/products/{slug}` | One product |
| `GET` | `/api/categories` | Category counts |
| `POST` | `/api/auth/register` | `{ name, email, password }` |
| `POST` | `/api/auth/login` | `{ email, password }` |
| `POST` | `/api/newsletter` | `{ email }` |
| `POST` | `/api/contact` | `{ name, email, message }` |
| `POST` | `/api/orders` | Place an order |
| `GET` | `/api/orders/track?number=&email=` | Look up an order |

Order body:

```json
{
  "email": "asha@example.com",
  "name": "Asha",
  "phone": "9999999999",
  "address": "12 MG Road",
  "city": "Bengaluru",
  "pincode": "560001",
  "items": [{ "slug": "super-micronized-creatine-monohydrate", "qty": 1 }]
}
```

A successful order returns an order number such as `CP595217`. Tracking needs that number and the same email.

Free delivery on the storefront starts at Rs. 1,499.

## Notes

- Product photos and videos are loaded from the COREPULSE Shopify CDN.
- CORS allows `http://localhost:5173` and `http://127.0.0.1:5173`.
- `backend/target`, `frontend/node_modules`, and `frontend/dist` are not part of the repo. Build them locally.
