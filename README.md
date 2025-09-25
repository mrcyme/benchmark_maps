MobilityTwin Map Benchmark (DeckGL, Mapbox GL/MapLibre, Cesium)

- Plain JS, no build step. Served by a tiny Node server.
- Views: DeckGL (emoji icons), Mapbox GL/MapLibre (text icons), Cesium billboards (icons), Cesium 3D (boxes as placeholders).
- Smooth movement by interpolating between API snapshots (20s cadence).
- Performance HUD shows FPS, drawn count, and memory use.

API
- Upstream: `https://api.mobilitytwin.brussels/stib/vehicle-position` (Bearer token required)
- This app proxies via `/api/vehicle-position` using `MTB_API_TOKEN` from `.env`
- Optional query: `timestamp` (seconds since epoch). If omitted, latest is used.

Setup
1) Node 18+ installed
2) Install deps:
   - `npm install`
3) Create `.env`:
   - `PORT=3000`
   - `MTB_API_TOKEN=...` (required)
   - `MAPBOX_TOKEN=...` (optional)
   - `CESIUM_ION_TOKEN=...` (optional)
4) Start:
   - `npm run dev` (auto-reload) or `npm start`
5) Open `http://localhost:3000`

Notes
- If tokens are missing, Mapbox falls back to MapLibre; Cesium works without Ion for base components.
- Icons are emoji for DeckGL, text for Mapbox/MapLibre, billboards for Cesium. You can swap in `/public/icons/*.svg` as needed.

Original request
- Show real-time vehicle positions with smooth interpolation between t-1 and t (20s cadence)
- Provide versions in DeckGL, Mapbox GL, and Cesium (icons and simple 3D)
- Include performance indicators to compare map services
