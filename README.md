# BdayCraft — Personalized Birthday Website Builder

Create personalized, shareable birthday websites with custom cakes, atmospheric backgrounds, candle wishes, and animated photo memories.

## Local Development

On Windows PowerShell (if `npm.ps1` execution is disabled), use `npm.cmd`:

```bash
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`.

## Deploying Online (Render or Railway)

BdayCraft stores creator accounts and birthday projects in SQLite (`bdaycraft.db`) and uploaded photos in `uploads/`. Both are stored inside `DATA_DIR` (defaults to `./data`).

### Option A: Deploy to Render (via Blueprint `render.yaml`)

1. Push this repository to GitHub.
2. In the [Render Dashboard](https://dashboard.render.com), click **New + -> Blueprint** and connect your GitHub repository.
3. Render automatically reads `render.yaml`:
   - Uses Node 22 (`node:sqlite` support)
   - Mounts a persistent disk at `/var/data` and sets `DATA_DIR=/var/data`
   - Generates `AUTH_SECRET` automatically
   - Checks `/api/health`

### Option B: Deploy to Railway

1. Push this repository to GitHub.
2. In [Railway](https://railway.app), click **New Project -> Deploy from GitHub Repo**.
3. Attach a **Volume** to your service (e.g. mount path `/app/data`).
4. Add environment variables:
   - `DATA_DIR=/app/data`
   - `AUTH_SECRET=<long-random-secret>`
5. Railway uses `railway.toml` + `package.json` (`engines.node >= 22.0.0`) and checks `/api/health`.
