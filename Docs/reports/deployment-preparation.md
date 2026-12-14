# MINTA — Git Repository Recovery & Deployment Preparation Report

## 1. Final Repository Structure
Single unified Git repository at `Ecommerce(Training)/` on branch `main`:
- `Docs/` (documentation & execution/audit reports)
- `UI/` (Stitch design references & design system)
- `backend/` (Node.js + Express + TypeScript + Mongoose API)
- `naqla-ecommerce/` (React 19 + TypeScript + Vite + Tailwind CSS v4 frontend)
- `.gitignore` (root ignore rules covering frontend & backend)

## 2. Git Recovery Actions Performed
- **Removed Incorrect Root Remote**: Removed `origin` pointing to `https://github.com/Not-Just-Crudz/FitFind-UI-UX.git`. Left root remotes unconfigured until a dedicated MINTA GitHub repository URL is created and added manually.
- **Renamed Root Branch**: Renamed `master` → `main` (`git branch -M main`).
- **Verified Secret & Artifact Safety**: Confirmed `backend/.env`, `node_modules/`, and `dist/` were never tracked in root commit `0e631d4`.

## 3. Nested Repository Resolution
- **Initial State**: `naqla-ecommerce/` contained a nested `.git` repository (branch `main`, remote `Ecommerce-MINTA-.git`, 2 commits `181ff37` and `24169a6`, plus uncommitted auth/orders/UI changes), and the root commit `0e631d4` tracked `naqla-ecommerce` as a Gitlink (`160000`) instead of its files.
- **Resolution**: Removed the Gitlink entry from the root index (`git rm --cached naqla-ecommerce`) and removed `naqla-ecommerce/.git` so `naqla-ecommerce/` is tracked as a normal directory inside the unified root repository while preserving 100% of frontend source files and working-tree work.
- **Tradeoff Documented**: The 2 historical commits inside the nested `naqla-ecommerce/.git` are superseded by the unified root repository snapshot rather than maintaining a broken Gitlink/submodule.

## 4. Root `.gitignore` Configuration
Created `Ecommerce(Training)/.gitignore` ignoring:
- `node_modules/`, `naqla-ecommerce/node_modules/`, `backend/node_modules/`
- `dist/`, `dist-ssr/`, `build/`, `coverage/`, `.vite/`, `naqla-ecommerce/dist/`, `backend/dist/`
- `.env`, `.env.*`, `*.local` (while explicitly allowing `!.env.example`, `!.env.production.example`, `!naqla-ecommerce/.env.example`, `!backend/.env.example`)
- Private keys, certificates, local DB dumps (`*.pem`, `*.key`, `*.crt`, `*.p12`, `*.dump`, `*.sql`, `*.sqlite`)
- Logs, temporary files, OS files (`.DS_Store`, `Thumbs.db`), and local IDE settings (`.vscode/*`, `!.vscode/extensions.json`, `.idea/`)

## 5. Frontend Deployment Configuration (Vercel)
- **Root Directory**: `naqla-ecommerce`
- **Framework Preset**: Vite
- **Build Command**: `npm run build` (`tsc -b && vite build`)
- **Output Directory**: `dist`
- **Created**:
  - `naqla-ecommerce/vercel.json`: SPA rewrite rule (`/(.*) -> /index.html`) so direct navigation and browser refreshes on `/products`, `/orders`, `/login`, `/checkout`, `/order-confirmation/:orderId`, etc. work on Vercel.
  - `naqla-ecommerce/.env.example`: Documents `VITE_API_URL=http://localhost:5000`.
- **Verified**: `src/lib/api/config.ts` reads `import.meta.env.VITE_API_URL || "http://localhost:5000"` and `public/` assets use root-relative paths (`/images/...`, `/hero-*.png`).

## 6. Backend Deployment Configuration (Render)
- **Root Directory**: `backend`
- **Runtime**: Node.js
- **Build Command**: `npm install && npm run build` (`tsc`)
- **Start Command**: `npm start` (`node dist/server.js`)
- **Health Check Path**: `/api/health`
- **Verified**:
  - `env.ts` reads `PORT` (coerced number, defaults to `5000`), `NODE_ENV`, `FRONTEND_URL`, `MONGODB_URI`, and `JWT_SECRET`.
  - `server.ts` connects to MongoDB before listening on `env.PORT` and exits with code `1` on DB connection failure.

## 7. Required Environment Variables

### Vercel (`naqla-ecommerce`)
- `VITE_API_URL` — Public HTTPS URL of the deployed Render backend (e.g., `https://minta-api.onrender.com`, no trailing slash).

### Render (`backend`)
- `NODE_ENV` = `production`
- `PORT` — Provided automatically by Render (or `10000`).
- `FRONTEND_URL` — Exact Vercel production origin (e.g., `https://minta-store.vercel.app`, no trailing slash).
- `MONGODB_URI` — Hosted MongoDB connection string (e.g., MongoDB Atlas).
- `JWT_SECRET` — Strong random secret (at least 32+ characters).

## 8. Vercel Deployment Instructions
1. Import the unified GitHub repository into Vercel.
2. Set **Root Directory** to `naqla-ecommerce`.
3. Confirm **Framework Preset**: `Vite`, **Build Command**: `npm run build`, **Output Directory**: `dist`.
4. Add environment variable `VITE_API_URL` pointing to your Render backend URL.
5. Deploy and copy the resulting `https://...vercel.app` URL into Render's `FRONTEND_URL`.

## 9. Render Deployment Instructions
1. Create a new **Web Service** on Render connected to the unified GitHub repository.
2. Set **Root Directory** to `backend`, **Runtime** to `Node`.
3. Set **Build Command** to `npm install && npm run build` and **Start Command** to `npm start`.
4. Set **Health Check Path** to `/api/health`.
5. Configure `NODE_ENV=production`, `FRONTEND_URL`, `MONGODB_URI`, and `JWT_SECRET` in Render Environment Variables.
6. Deploy and verify `GET https://<your-render-url>/api/health` returns `200 OK`.

## 10. Database Hosting Requirements
- Production requires a managed MongoDB instance (such as MongoDB Atlas) reachable from Render (`MONGODB_URI`), as `localhost:27017` is only available locally.
- Database provider selection and Atlas IP/network access configuration remain a separate setup step.

## 11. CORS and Cookie Considerations
- Frontend (Vercel) and Backend (Render) run on different domains.
- Backend `cors` uses `{ origin: env.FRONTEND_URL, credentials: true }` (explicit origin, not `*`), and frontend `backendClient.ts` sends `credentials: "include"`.
- In production (`NODE_ENV=production`), `minta_token` is set with `httpOnly: true`, `secure: true`, `sameSite: "none"`, `path: "/"`.
- **Important**: Both Vercel and Render must use HTTPS, `FRONTEND_URL` must match the exact browser origin (no trailing slash), and third-party cookie blocking in strict browser privacy modes (e.g., Safari ITP across unrelated domains) can affect cross-site `SameSite=None` cookies unless a custom subdomain (e.g., `api.yourdomain.com` + `yourdomain.com`) is used.

## 12. Remaining Deployment Blockers & Manual Git Commands
- **Remaining Blockers**:
  1. Create a dedicated MINTA GitHub repository.
  2. Provision a hosted MongoDB database (`MONGODB_URI`) and generate a production `JWT_SECRET`.
  3. (Recommended from Audit) Add rate limiting (`express-rate-limit`) and `helmet` before opening to public traffic.
- **Verification Results**:
  - Backend `npm run typecheck` & `npm run build`: **Passed** (exit code `0`).
  - Frontend `npm run lint` & `npm run build`: **Passed** (exit code `0`, built in `1.64s`).
  - Git branch: `main`; Remotes: none; Gitlinks (`160000`): none; `.env` / `node_modules` / `dist`: ignored (`!!`).

### Exact Manual Commands to Review, Commit, and Push
```powershell
cd "c:\Hosam\Apps\React Projects\Ecommerce(Training)"
git status
git add .
git status --short
git commit -m "chore(repo): unify MINTA frontend and backend and prepare deployment configs"
git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_MINTA_REPO>.git
git push -u origin main
```
