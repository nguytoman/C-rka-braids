# CLAUDE.md — Cérka Braids

Pokyny pro Claude Code při práci v tomto projektu.

## Projekt

Web pro salon copánků Cérka Braids v Uherském Hradišti. Zákaznice: festivalové dívky + děti.

## Struktura

```
copanky/
  frontend/   React 18 + Vite + Tailwind
  backend/    Express + MongoDB Atlas
```

Detailní architektura viz [architecture.md](architecture.md).

## Spuštění

```bash
# Frontend (port 5173)
cd frontend && npm run dev

# Backend (port 3000)
cd backend && npm run dev
```

## Brand

- Barvy: `#E6007E` (hot pink), `#EEEAE6` (cream), `#1A1A1A` (dark)
- Fonty: Fraunces (nadpisy), Quicksand (tělo), Dancing Script (akcenty)
- Tailwind třídy: `text-pink-primary`, `bg-cream`, `bg-dark`

## Pravidla

- **Bez komentářů** — nepřidávej komentáře ani docstringy ke kódu, který jsi nezměnil
- **Bez zbytečných abstrakcí** — žádné utility pro jednorázové operace
- **Czech routes** — URL jsou česky: `/galerie`, `/cenik`, `/rezervace`, `/kontakt`
- **Bez error handling pro nemožné scénáře** — validuj jen na hranicích systému (user input, API)
- **architecture.md aktualizuj** při každé strukturální změně (nová stránka, nový endpoint, nový model, nová komponenta)

## Env proměnné

**Backend** (`backend/.env`):
- `MONGODB_URI` — MongoDB Atlas connection string
- `SMTP_*` — SMTP credentials pro Nodemailer
- `FRONTEND_URL` — povolená CORS origin
- `PORT` — výchozí 3000

**Frontend** (`frontend/.env`):
- `VITE_API_URL` — URL backendu (ve Vite konfigu je proxy `/api` → backend)

## Deploy

- Frontend → Vercel
- Backend → Railway
- CI/CD: `.github/workflows/deploy.yml`
