# Healthcare Frontend - Final Verification Checklist

## Environment

1. Copy `.env.example` to `.env`.
2. Ensure `VITE_API_BASE_URL` points to the backend `/api` URL.
3. Start the backend before testing protected workflows.

## Public workflow

- Home page loads without authentication.
- Doctor list and search load without authentication.
- Doctor details and available slots load without authentication.
- Booking redirects unauthenticated users to login.

## Authentication and authorization

- Login stores the JWT and authenticated user.
- `PATIENT` can access `/patient` only.
- `DOCTOR` can access `/doctor` only.
- `FINANCE` can access `/finance` only.
- A user with the wrong role is redirected to `/unauthorized`.
- A `401` response clears the expired session and redirects to `/login`.

## Patient workflow

- Patient can create a booking.
- Patient bookings display doctor name, image, and specialty where returned by the API.
- Patient can cancel an eligible booking.

## Doctor workflow

- Doctor bookings are resolved from the JWT without manually entering a doctor ID.
- Doctor can start only one active visit.
- Medical notes are required when starting a visit.
- Doctor can add, update, and delete treatments.
- Visit total updates after treatment mutations.
- Doctor cannot complete a visit without at least one treatment.
- Completing the visit returns the doctor to the dashboard.

## Finance workflow

- Finance can search by visit ID, doctor name, and patient name.
- Finance can expand each visit and review treatments and totals.
- Summary cards match the returned search results.

## Quality commands

```bash
npm install
npm run lint
npm run build
npm run preview
```
