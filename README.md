# Mohamed El-Taher — Portfolio

A React + Vite + three.js portfolio with an interactive 3D skills graph.

## Run locally

```bash
npm install
npm run dev
```

## Before deploying

Open `src/App.jsx` and replace the placeholder contact details near the bottom
of the file (search for `your@email.com`, `github.com/yourusername`,
`linkedin.com/in/yourusername`) with your real ones.

## Deploy on GitHub + Vercel

1. **Push to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in with GitHub.
   - Click **Add New → Project**, then select this repository.
   - Vercel auto-detects Vite. Framework Preset: **Vite**, Build Command:
     `npm run build`, Output Directory: `dist`. Leave defaults and click
     **Deploy**.
   - You'll get a live URL (e.g. `your-project.vercel.app`) that works on
     both desktop and mobile — the layout is fully responsive.

Every push to `main` afterwards redeploys automatically.
