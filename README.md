# Steam Redesign (Community) — Figma Eval

Routes:
- `#/` gallery of all exported frames
- `#/<frame-slug>` render a specific frame (e.g. `#/store-page`)

Local dev:
1. `npm install`
2. (Optional) `bash scripts/sync-frames.sh` to populate `public/assets/frames/`
3. `npm run dev`

Notes:
- Frame PNGs are exported from Figma (see `figma_exports/` and `ground_truth/` locally).
- The deployed build contains the frame assets under `assets/frames/`.

