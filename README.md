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

1. Push this folder to a new GitHub repository (with `main` as the default branch).
2. In your GitHub repository, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Every push to `main` automatically runs `.github/workflows/deploy.yml` and publishes your live site!

## Controls

- **Drag / 1-finger touch:** Rotate around the flower
- **Scroll / 2-finger pinch:** Zoom in and out
- **Tap `↻` or press `R`:** Replay the 30-second bloom animation
- **URL helpers:** `?seek=28&pause` (jump to timestamp), `?q=low` or `?q=high` (override quality preset)
