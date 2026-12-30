# ASIP cloud demo deployment

The Vercel frontend calls the Render API and Socket.IO directly over HTTPS/WSS.
The Render Docker service runs the Node API on the public Render port and the
Python AI service on private loopback. It requires an external MongoDB database.

## 1. Push the deployment configuration

Commit these changes to the GitHub repository and push the deployment branch.

## 2. Create a Vercel project

Import the repository at https://vercel.com/new and choose `frontend` as Root
Directory. The included `vercel.json` specifies Vite, npm ci, the production
build, dist output and SPA routing. Note the production domain chosen by Vercel.
Do not use real candidate recordings while the demo is being configured.

## 3. Provision MongoDB

Create a dedicated hosted MongoDB database (for example, MongoDB Atlas free
tier), a restricted application database user, and allow the Render service's
outbound addresses. Obtain its MongoDB URI. Keep this outside Git and Vercel.

## 4. Create Render backend

In https://dashboard.render.com select New Blueprint, link the same
repository/branch, and use the root `render.yaml`. Confirm the free compute
plan and supply these values through Render's environment settings:

- `MONGODB_URI`: hosted MongoDB connection string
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
- Sign up and sign in with synthetic demo accounts; check browser network for
  successful API calls, authorized Socket.IO and test interview frame analysis.
- Test with separate devices and browser camera/mic permission.
- Watch Render logs and memory. Free instances sleep, have limited resources
  and can restart; interview state in memory may be lost. This is a demo
  deployment, not a validated production service for real candidate data.
- To roll back, redeploy the previous known-good commit on both hosts. Do not
  delete or recreate the database as part of a code rollback.
