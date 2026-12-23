# I Love You — 117 Languages 🌹

A 3D peony-rose built entirely out of *"I love you"* in **117 languages** (each in its native script), rendered with React Three Fiber, custom GLSL shaders, GSAP choreography, and a glossy planar mirror floor.

Optimized for **desktop and mobile** (adaptive DPR, zero-MSAA mobile post-processing, lightweight reflection pass, and touch-friendly OrbitControls) and ready for **GitHub Pages**.

## Run Locally

```bash
npm install
npm run dev
```

Or build a single self-contained HTML file:

```bash
npm run build:single
```

## Host on GitHub Pages

### Option A — Instant (Deploy from `docs/` branch, no build needed)
1. Open **Settings → Pages → Build and deployment → Source** and select **Deploy from a branch**.
2. Choose branch **`main`** and folder **`/docs`**, then click **Save**.
3. Your live mobile & desktop site will be online at `https://gulfazcoder.github.io/i-love-you-flower/`.

### Option B — Automatic via GitHub Actions
1. Open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
2. Every push to `main` automatically runs `.github/workflows/deploy.yml`.

## Controls

- **Drag / 1-finger touch:** Rotate around the flower
- **Scroll / 2-finger pinch:** Zoom in and out
- **Tap `↻` or press `R`:** Replay the 30-second bloom animation
- **URL helpers:** `?seek=28&pause` (jump to timestamp), `?q=low` or `?q=high` (override quality preset)
