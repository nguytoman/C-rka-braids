# Architecture — Cérka Braids

> Aktualizuj tento soubor při každé strukturální změně: nová stránka, nový endpoint, nový model, nová komponenta.

## Stack

| Vrstva | Technologie |
|--------|-------------|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion, React Router v6 |
| State / Data | TanStack Query, Zustand, React Hook Form |
| HTTP klient | Axios (přes Vite proxy `/api`) |
| Backend | Node.js, Express 5, Mongoose |
| DB | MongoDB Atlas |
| Email | Nodemailer |
| Middleware | Helmet, CORS, Morgan, rate-limiter, Zod validate |
| Deploy | Vercel (frontend), Railway (backend) |

---

## Frontend

### Stránky (`frontend/src/pages/`)

| Soubor | Route | Popis |
|--------|-------|-------|
| `Home.jsx` | `/` | Landing page s Hero, Motto, výběrem služeb |
| `Gallery.jsx` | `/galerie` | Galerie fotek (momentálně placeholder, plánuje se Cloudinary) |
| `Pricing.jsx` | `/cenik` | Ceník — načítá služby z API |
| `Booking.jsx` | `/rezervace` | Formulář rezervace |
| `Contact.jsx` | `/kontakt` | Kontaktní formulář |

### Komponenty (`frontend/src/components/`)

| Soubor | Popis |
|--------|-------|
| `Navbar.jsx` | Navigace |
| `Footer.jsx` | Patička |
| `Hero.jsx` | Hero sekce na homepage |
| `Motto.jsx` | Motto sekce |
| `BraidCard.jsx` | Karta stylu copánků |
| `BookingForm.jsx` | Formulář rezervace |
| `PriceTag.jsx` | Vizualizace ceny |
| `StarburstLogo.jsx` | SVG logo |

### Hooks (`frontend/src/hooks/`)

| Soubor | Popis |
|--------|-------|
| `useServices.js` | TanStack Query — načítání služeb z `/api/services` |
| `useBooking.js` | TanStack Query mutation — odeslání rezervace na `/api/bookings` |

### Store (`frontend/src/store/`)

| Soubor | Popis |
|--------|-------|
| `bookingStore.js` | Zustand store pro stav rezervačního formuláře |

### Utilitky

| Soubor | Popis |
|--------|-------|
| `src/utils/api.js` | Axios instance s `baseURL: '/api'` |
| `src/styles/globals.css` | Globální Tailwind styly |

---

## Backend

### API endpointy

| Metoda | Path | Controller | Popis |
|--------|------|------------|-------|
| GET | `/api/health` | inline | Health check |
| GET | `/api/services` | `serviceController` | Seznam aktivních služeb |
| POST | `/api/bookings` | `bookingController` | Vytvoření rezervace |
| GET | `/api/bookings` | `bookingController` | Seznam rezervací (admin) |
| POST | `/api/contact` | `contactController` | Odeslání kontaktního formuláře emailem |

### Modely (`backend/src/models/`)

**Booking**
```
name: String (required)
contact: String (required)       // telefon nebo email
serviceType: String (required)
date: Date (required)
note: String
status: 'pending' | 'confirmed' | 'cancelled'
timestamps: true
```

**Service**
```
name: String (required)
priceFrom: Number (required)
durationLabel: String (required)
note: String
category: 'box-braids' | 'kanekalon' | 'jumbo' | 'cornrows' | 'other'
active: Boolean (default: true)
timestamps: true
```

### Middleware (`backend/src/middleware/`)

| Soubor | Popis |
|--------|-------|
| `rateLimiter.js` | Rate limiting pro API |
| `validate.js` | Validace request body (Zod nebo express-validator) |

### Utilitky (`backend/src/utils/`)

| Soubor | Popis |
|--------|-------|
| `mailer.js` | Nodemailer transport — posílá potvrzení rezervací a kontaktní zprávy |

---

## Datový tok — Rezervace

```
Booking.jsx (stránka)
  └─ BookingForm.jsx (komponenta)
       └─ useBooking.js (hook, TanStack Query mutation)
            └─ POST /api/bookings
                 └─ bookingController.js
                      ├─ validate middleware
                      ├─ Booking.save() → MongoDB Atlas
                      └─ mailer.js → potvrzovací email
```

## Datový tok — Ceník

```
Pricing.jsx
  └─ useServices.js (hook, TanStack Query)
       └─ GET /api/services
            └─ serviceController.js
                 └─ Service.find({ active: true }) → MongoDB Atlas
```

---

## Plánované změny / TODO

- Galerie: integrace Cloudinary pro reálné fotky
- Admin panel: správa rezervací a služeb (autentizace zatím není)
- `.env` soubory: doplnit reálné SMTP a MongoDB credentials před deplojem
