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

## Phase 2 - Doctor discovery and availability

This version also implements:

- Debounced doctor-name search using `GET /api/doctors?search=`
- Doctor details using `GET /api/doctors/:doctorId`
- Public available appointments using `GET /api/doctors/:doctorId/available-slots?date=YYYY-MM-DD`
- MUI date picker with past dates disabled
- Start-time and end-time slot selection
- Public-to-login redirect preparation for the booking phase

## Phase 3 - Patient booking flow

This version implements the complete patient booking flow:

- `POST /api/bookings`
- `GET /api/bookings/my`
- `DELETE /api/bookings/:id`
- Booking confirmation page
- Patient appointment cards and status chips
- Cancellation confirmation dialog
- React Query cache invalidation for bookings and available slots
- Automatic return to the selected appointment after patient login

The frontend never sends `patientId`; the backend obtains the patient identity from the JWT token.

## Phase 4 - Doctor dashboard and visit start

This phase implements:

- Authenticated doctor bookings through `GET /api/bookings/doctor/my`
- Patient name and email inside doctor booking cards
- Starting a visit through `POST /api/visits/start/:bookingId`
- Doctor visits through `GET /api/visits/my`
- Detection and display of the active `IN_PROGRESS` visit
- Frontend prevention of starting a second visit while one is active
- Doctor-only routes based on the authenticated JWT session

The next phase will add medical notes, diagnosis, multiple treatments, automatic totals, and visit completion.

## Phase 6 - Finance dashboard

This phase implements the protected finance workflow:

- `GET /api/finance/visits`
- Search by visit ID, doctor name, and patient name
- Finance summary cards for visits, treatments, and total amounts
- Expandable visit details with appointment and clinical information
- Treatment-level amounts and synchronized visit totals
- FINANCE-only route protection

## Final release

The final release includes public doctor discovery, authentication and role-based authorization, patient bookings, doctor visits and treatments, and finance review.

### Quick start

```bash
npm install
```

Copy the environment file:

```powershell
Copy-Item .env.example .env
```

Start development:

```bash
npm run dev
```

The default API URL is `http://localhost:3000/api`. Change `VITE_API_BASE_URL` in `.env` if the backend uses another port or host.

### Production verification

```bash
npm run lint
npm run build
npm run preview
```

Route-level lazy loading and vendor chunk splitting are enabled to reduce the initial application bundle.
