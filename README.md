# CarePoint Frontend — Phase 1

This phase includes the production foundation, MUI theme, responsive navigation, footer, real doctor preview, Login, Register, JWT storage, auto-login, Axios interceptors, protected routes, role routes, and dashboard shell.

## Backend contracts

- `POST /api/auth/login` with `{ email, password }`
- `POST /api/auth/register` with `{ name, email, password }`
- `GET /api/doctors`

The registration form intentionally does not send a phone number because the backend RegisterDto does not accept it.

No fake statistics or testimonials are included.

## Run

```bash
npm install
cp .env.example .env
npm run dev
```

PowerShell:

```powershell
Copy-Item .env.example .env
npm run dev
```

## Build

```bash
npm run build
```
