# PlaySlot · Frontend

[Live app](https://playslot.sifatbuilds.dev/) · [Browse turfs](https://playslot.sifatbuilds.dev/turfs) · [Backend repository](https://github.com/Sifat2245/playslot-backend) · [API health](https://ps.sifatbuilds.dev/health)

Finding an open pitch often means calling several venues and waiting for a reply. PlaySlot lets teams compare courts, see available times and pay for a reservation. Owners manage online and phone bookings on the same calendar.

## Try the demo

Open [Log in](https://playslot.sifatbuilds.dev/login), select a role to fill both fields, then click **Log in**. You can also enter the credentials manually.

| Role | Email | Password | Dashboard |
| --- | --- | --- | --- |
| Player | `player@playslot.example` | `12345678` | `/dashboard/player` |
| Admin | `admin@playslot.example` | `12345678` | `/dashboard/admin` |
| Owner | `owner@playslot.example` | `12345678` | `/dashboard/owner` |

> These shared accounts have working permissions. The admin can change roles and block users. Use a dedicated demo database and Stripe test mode. Keep personal data out of the demo. Remove the shortcuts and revoke these accounts before accepting real customers.

## What each role can do

- **Players** can compare venues, view photos and facilities, reserve a slot, pay through Stripe Checkout and download receipts. The dashboard highlights the next confirmed game.
- **Owners** can manage their turf listings, set hours and slot lengths, block unavailable times, book for callers and record offline payments.
- **Admins** can review turf submissions, change roles, block or unblock users and monitor bookings and payment volume across the platform.

The homepage includes sample sports content. Turf listings, availability and dashboard records come from the API.

## Finding a turf

Search by name or area, filter by available time, price, team size, surface and amenities, then sort by price or newest first. The API returns one page at a time. The browser keeps the search and page in the URL so a filtered list can be shared or reopened.

## Booking a game

1. Open **Turfs**, choose a venue and select **Available slots**. Times use Dhaka local time.
2. Reserve a slot as a player. The hold lasts up to five minutes or until kickoff, whichever comes first.
3. Pay through Stripe Checkout. The API confirms the booking automatically after verifying an on-time payment.
4. Open **My bookings** for game details or **Payments** for the receipt.

## Google sign-in

Create a Web application client in [Google Cloud](https://console.cloud.google.com/auth/clients). Add `http://localhost:3000` and `https://playslot.sifatbuilds.dev` to **Authorized JavaScript origins**. Add any other frontend origin you actually use, including its port. Set the same Web client ID in `GOOGLE_CLIENT_ID` on the API and `NEXT_PUBLIC_GOOGLE_CLIENT_ID` on the frontend before building. Restart local servers after editing environment files.

The [Google Identity Services button](https://developers.google.com/identity/gsi/web/guides/display-button) returns an ID token in the browser. The frontend posts it as `credential` to `POST /api/v1/auth/google`. Express [verifies the ID token](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token) and verified email, identifies the account by Google's subject ID and checks for an existing account. This popup flow needs no client secret or redirect URI.

On first Google sign-in, the API returns `requiresRole: true` and the verified email. Choosing Player or Turf Owner resubmits the credential with `role` set to `player` or `owner`. The server verifies the credential again before creating the account and session. Returning users retain their stored role. Existing password accounts must use their original sign-in method. Account deletion requires verification with the same Google account.

## Stack and design

Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, React Hook Form, Axios and TanStack Query.

The browser calls `/backend/api/v1` on the frontend origin. Next.js forwards those requests to Express. This lets browser requests and server-rendered dashboard pages use the same `playslot_session` cookie. Express stores the JWT in an HttpOnly cookie so client JavaScript cannot read it. The cookie uses SameSite=Lax and Secure in production.

The route proxy checks the session and role before rendering a dashboard. Express independently checks access to each private resource. Login returns visitors to the requested turf or an authorized private page. Direct logins and unauthorized destinations open the dashboard for the role returned by the server.

## Run locally

Use Node.js 22.12+ and npm. Start the [API](https://github.com/Sifat2245/playslot-backend#run-locally) on port 5000 first.

```sh
git clone https://github.com/Sifat2245/PlaySlot.git
cd PlaySlot
npm ci
cp .env.example .env.development
npm run dev
```

Open [localhost:3000](http://localhost:3000). A fresh backend seed generates its own passwords. Enter those manually when using a separate local database.

| Public variable | Development | Deployment |
| --- | --- | --- |
| `NEXT_PUBLIC_FRONTEND_URL` | `http://localhost:3000` | `https://playslot.sifatbuilds.dev` |
| `NEXT_PUBLIC_BACKEND_URL` | `http://localhost:5000` | `https://ps.sifatbuilds.dev` |

Set these origins before building. Keep the database URL, JWT signing key and Stripe secrets on the backend.

## Project guide

| Path | Purpose |
| --- | --- |
| `src/app` | Public pages, authentication, dashboards and payment return pages |
| `src/proxy.ts` | Session checks and role redirects |
| `src/services` and `src/hooks/api` | Feature-specific requests and TanStack Query hooks |
| `src/app/api/payments` | PDF and CSV downloads using authorized backend reports |
| `src/dummy-data/home` | Homepage sample content |

Run `npm run lint`, `npx tsc --noEmit` and `npm run build` before deployment. Use `npm start` to serve the production build locally. See [asset credits](ASSETS.md) for image sources.
