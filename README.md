# Bhram Dev

Portfolio site built with Vite, React, Tailwind CSS, and a PWA manifest. The API uses Fastify on Node.js and PostgreSQL. The UI is organized page by page so each route can be developed independently.

## Run locally

```sh
npm install
npm run db:init
npm run dev:all
```

Copy `.env.example` to `.env` and set `DATABASE_URL` and a private `JWT_SECRET` before initializing the database or starting the API. Registration creates an account immediately with a name, mobile number (prefilled with +91), email address, and password; mobile numbers are stored but neither phone nor email verification is required. For Neon, paste its full connection string into `DATABASE_URL` (including `?sslmode=require`) and run `npm run db:init`; the command creates the tables, applies pending migrations, and checks the starter data. The migration runner records applied files, so rerunning it is safe. On Render, set the same Neon connection string as `DATABASE_URL`. The API applies pending migrations on startup and binds to Render's public interface. If the frontend and API are separate Render services, set the frontend's build-time `VITE_API_URL` to the API origin and set the API's `CORS_ORIGIN` to the frontend origin. Run `npm run db:init` once when first setting up the database if you also want to load the admin account from `ADMIN_FULL_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`; keep those values private. `npm run dev` starts the API and Vite together; `npm run dev:web` starts only Vite if the API is already running. Migrations create separate tables for the site settings, profile, projects, technologies and their associations, skills, social links, contact messages, user accounts, and website requests. Migrations 012 through 015 populate earlier selected projects and case-study galleries; migration 026 adds The Pavilion, InterviewOS, and Bhram Gaming E-Sports. Migration 027 restores Northstar Studio's original links and screenshots and adds Master Page (Restro Control Room) as a separate project. Add future project updates through new migrations. Social URLs remain empty until supplied.

## Project layout

```text
src/
  app/                 Application routes and shared page links
  components/          Shared layout and UI components
  pages/               One folder per page/route
    HomePage/
    AboutPage/
    ProjectsPage/
    ProjectDetailPage/
    ContactPage/
    OrderWebsitePage/
    LoginPage/
    RegisterPage/
    NotificationsPage/
    AdminPage/
  styles.css            Global styles and Tailwind entry
  main.jsx              Application entry point
public/                 PWA icon and static assets
```

Login is the default route. Registration creates the account and starts a signed-in session immediately. All site pages and their data APIs require an authenticated session; registration is linked from the login page. Contact messages and website requests are saved to PostgreSQL. Passwords use scrypt hashes and sessions use HTTP-only cookies. Admin routes require an account initialized from the `ADMIN_*` environment settings.

Add each new page to the routes in `src/app/App.jsx` and the shared `src/app/sitePages.js` list so it appears in both the navbar and footer.
