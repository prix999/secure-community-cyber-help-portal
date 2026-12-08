# Secure Community Cyber Help Portal

A BCA minor project by Prithika Dey and Kaushav Karmakar, Department of Computer Application, Girijananda Chowdhury University.

The portal provides practical cyber-safety awareness, multilingual incident guidance, official reporting resources, a basic URL heuristic, account registration, private incident reports, and support referrals. CyberSathi displays predefined safety steps; it does not investigate incidents or file complaints.

## Technology

- Frontend: React, Vite, Tailwind CSS, React i18next
- Backend: Node.js, Express, TypeScript, REST APIs
- Database: PostgreSQL with Prisma
- Deployment targets: Vercel (client), Render (API), Neon (PostgreSQL)

## Local development

1. Install dependencies:

   ```sh
   cd server && npm ci
   cd ../client && npm ci
   ```

2. Copy `server/.env.example` to `server/.env` and set `DATABASE_URL` and a private `JWT_SECRET`. Do not commit `.env` or paste secrets into source control.

3. Generate the Prisma client and apply the checked-in migrations to your development database:

   ```sh
   cd server
   npx prisma generate
   npx prisma migrate deploy
   npm run dev
   ```

4. In a separate terminal, start the Vite development server:

   ```sh
   cd client
   npm run dev
   ```

   Vite proxies `/api` requests to `http://localhost:5000` during development.

## Deployment

### Render API

- Create a Node web service with the repository's `server` directory as its root.
- Build command: `npm ci && npx prisma generate && npm run typecheck`
- Start command: `npm start`
- Configure `DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL`, and `PORT` in Render's environment settings. Use the Neon connection string and the exact deployed Vercel origin for `CLIENT_URL`.
- Apply database migrations as a deployment pre-deploy step with `npx prisma migrate deploy`. Do not run `prisma migrate dev` against production.

### Vercel frontend

- Import the repository with `client` as the root directory.
- Build command: `npm run build`; output directory: `dist`.
- Set `VITE_API_URL` to the deployed Render API base URL (no trailing slash), then redeploy.

The URL checker is a browser-side heuristic and does not query Google Safe Browsing, VirusTotal, or the submitted site. It cannot certify a link as safe. Referral requests are stored for portal review and are not automatically forwarded to authorities.

## Verification

```sh
cd client && npm run build && npm run lint
cd ../server && npm run typecheck
```

Database-backed registration, report, and referral workflows also require a reachable PostgreSQL database and valid server environment variables. Admin access requires an account whose role has been provisioned as `ADMIN` by a trusted database operator; public registration cannot grant that role.
