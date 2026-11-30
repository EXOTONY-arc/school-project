# Xeofy

Xeofy is a React/Vite music app with an Express/Node API, a FastAPI intelligence service, and PostgreSQL through Prisma.

## Local development

1. Start PostgreSQL and create the `musicapp` database.
2. Copy `.env.example` to `.env`, then set the database URL and distinct development secrets.
3. Install Node and Python dependencies, then apply migrations:

   ```sh
   npm install
   python -m pip install -r fastapi_app/requirements.txt
   npx prisma migrate dev
   ```

4. Run these commands in separate terminals:

   ```sh
   npm run server
   npm run fastapi
   npm run dev
   ```

   Open `http://localhost:5173`. Vite proxies `/api` to Express and `/ai` to FastAPI.
   For phone testing, set `CLIENT_ORIGIN` to the exact `http://<PC-IP>:5173` origin in `.env`; origins are not accepted with wildcards.

## Production build

`npm run build` creates:

- `dist/index.html`: the frontend HTML with its JavaScript, CSS, and logo inlined.
- `dist/server.js`: the bundled Node server, which serves the frontend and `/api`.

Run `npm start` after building, and run `npx prisma migrate deploy` once against the production database. FastAPI remains a separate Python service; it cannot run inside the Node bundle. For example:

```sh
python -m uvicorn fastapi_app.main:app --host 0.0.0.0 --port 8000
```

Set `VITE_AI_URL` at build time to the public FastAPI origin. Leave `VITE_API_URL` empty when the Node service serves both the frontend and `/api` on the same origin.

## Public hosting recommendation

A straightforward setup is Render web services for the bundled Node app and FastAPI, plus managed PostgreSQL. Attach a custom domain to the Node service (for example, `https://xeofy.example`) and an AI subdomain to FastAPI (for example, `https://ai.xeofy.example`). Enable HTTPS on both.

Configure the Node and Python services with the same `DATABASE_URL`, `JWT_ACCESS_SECRET`, and `CLIENT_ORIGIN`. In production, set `NODE_ENV=production`, `AI_ORIGIN` to the FastAPI origin, and three different randomly generated secrets of at least 32 characters: `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, and `JWT_STREAM_SECRET`. Set `VITE_AI_URL` to the same AI origin before building the frontend. Set `TRUST_PROXY` only to the exact number of trusted reverse-proxy hops used by the host.

Audio uploads use local disk storage. Use a persistent disk for the Node service and retain backups; ephemeral hosting storage will lose uploaded files on redeploy. Do not run `npm run db:seed` in production.

The developer dashboard is blocked by default in production. Keep `ADMIN_ALLOWED_IPS` empty unless you have fixed trusted client IPs and want to allowlist them. Do not expose it publicly without a private access layer such as a VPN.

## Security checks

- API origins are restricted to the configured client origin; refresh and logout also reject untrusted browser origins.
- Production startup requires HTTPS client origin and separate, strong access, refresh, and stream secrets.
- Uploads have file-count and size limits and must match supported audio signatures, not just file extensions or MIME types.
- Auth and uploads have dedicated rate limits; admin endpoints are network-restricted.
- Run `npm audit` and `pip-audit -r fastapi_app/requirements.txt` before deployment.
