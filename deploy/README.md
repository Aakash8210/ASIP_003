# ASIP cloud demo deployment

The Vercel frontend calls the Render API and Socket.IO directly over HTTPS/WSS.
The Render Docker service runs the Node API on the public Render port and the
Python AI service on private loopback. It requires an MongoDB Atlas database.

## 1. Push the deployment configuration

Commit these changes to the GitHub repository and push the deployment branch.

## 2. Create a Vercel project

Import the repository at https://vercel.com/new and choose `frontend` as Root
Directory. The included `vercel.json` specifies Vite, npm ci, the production
build, dist output and SPA routing. Note the production domain chosen by Vercel.
Do not use real candidate recordings while the demo is being configured.

## 3. Provision MongoDB

Create a dedicated MongoDB Atlas database (free tier for a demo), a restricted application database user, and allow the Render service's
outbound addresses. Obtain its MongoDB URI. Keep this outside Git and Vercel.

## 4. Create Render backend

In https://dashboard.render.com select New Blueprint, link the same
repository/branch, and use the root `render.yaml`. Confirm the free compute
plan and supply these values through Render's environment settings:

- `MONGODB_URI`: authenticated MongoDB Atlas SRV connection string
- `ALLOWED_ORIGINS`: exact HTTPS production Vercel origin (no trailing slash;
  comma-separated if multiple origins are explicitly allowed)

Render generates `JWT_SECRET`. The Docker image starts both services and uses
Render's assigned `PORT`. Python listens only on 127.0.0.1:8000. No AI service
URL needs to be configured in the browser.

## 5. Connect frontend

Set `VITE_API_BASE_URL` in Vercel's Production environment to the actual
HTTPS Render backend origin, without `/api` or a trailing slash. Redeploy the
frontend (Vite variables are embedded at build time).

## 6. Verify and operate

- Render `/health` returns HTTP 200.
- Render `/ready` returns HTTP 200 with database connected.
- Refresh a nested Vercel route and verify the SPA loads.
- Sign up and sign in with newly created synthetic demo accounts (do not seed the publicly documented development demo passwords into the live Atlas database); check browser network for
  successful API calls, authorized Socket.IO and test interview frame analysis.
- Test with separate devices and browser camera/mic permission.
- Watch Render logs and memory. Free instances sleep, have limited resources
  and can restart; interview state in memory may be lost. This is a demo
  deployment, not a validated production service for real candidate data.
- To roll back, redeploy the previous known-good commit on both hosts. Do not
  delete or recreate the database as part of a code rollback.

## Optional isolated public demo deployment

The three documented demo logins must not share the live database. For a public
demo, create a **second** free Render service using this repository and the same
Dockerfile, and a **second** Vercel project rooted at `frontend`.

1. In Atlas create a distinct database user with only `readWrite` on
   `interview_monitoring_demo` (not the live database), and use a unique
   password. Keep the existing live database user and database unchanged.
2. Set the demo Render service's `MONGODB_URI` to the new user's URI,
   `MONGODB_DB_NAME=interview_monitoring_demo`, `ASIP_DEMO_MODE=true`,
   `NODE_ENV=production`, a separately generated `JWT_SECRET`, and
   `ALLOWED_ORIGINS` to the demo Vercel origin. Use the same Oregon region
   and check that its outbound ranges are allowed in Atlas. It seeds the three
   public accounts idempotently before accepting requests; it refuses to seed
   in a non-demo database. Configure health check path `/ready`.
3. In the demo Vercel project set `VITE_API_BASE_URL` to the demo Render
   origin and `VITE_DEMO_MODE=true`. The demo login buttons will appear there.
   Public demo users must use synthetic data only.
4. Optionally set `VITE_DEMO_SITE_URL` in the live Vercel project to the demo
   site's exact HTTPS URL and redeploy. This adds a link to the isolated demo
   workspace without changing the live site's authentication or database.

Do not reuse the live database user or JWT secret for the demo service.
