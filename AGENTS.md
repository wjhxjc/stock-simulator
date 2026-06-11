# AGENTS.md — Stock Simulator (股票模拟器)

## Project Status

Implementation plan only (`PLAN.md`). No source code, dependencies, or build tooling yet.

## Architecture

- **Pure frontend** — vanilla HTML + CSS + JS, no framework, no build step, no package manager
- **3 files total**: `index.html`, `style.css`, `app.js`
- **Single JS file** (`app.js`) with module sections separated by comment headers — do NOT split into multiple files
- **No server** — all data in `localStorage` with `gs_` key prefix
- **K-line rendering** via raw Canvas 2D — no charting libraries
- **Sound** via Web Audio API `OscillatorNode` — no audio files

## Key Conventions

- K-line data stored as compact arrays `[timestamp,O,H,L,C,V]` (not JSON objects) to save ~40% space
- Chinese stock market conventions: red = up, green = down (opposite of US convention)
- A-share trading rules: 100-share lots, T+1 settlement, ±10% price limits (ST stocks ±5%)
- US-share trading: no lot size requirement, T+0
- Fee structure: A-share = 0.025% commission (min ¥5) + 0.1% stamp tax (sell only); US = $0.005/share (min $1)
- Price model: GBM + market beta correlation + event-driven offsets

## Implementation Order

6 phases, each independently runnable. Build strictly in order:
1. Basic framework + live quotes (GBM engine, time system, stock list)
2. K-line charts (Canvas renderer, MA overlays, minute chart)
3. Trading system (buy/sell, orders, holdings, fees, price limits)
4. News event system (200+ templates, sector/market correlation, chain reactions)
5. Auxiliary features (rankings, watchlist, history, analytics, search, alerts)
6. Polish (sound, onboarding, data export/import, reset, responsive)

## localStorage Keys

`gs_account`, `gs_holdings`, `gs_watchlist`, `gs_trades`, `gs_orders`, `gs_alerts`, `gs_events`, `gs_settings`, `gs_kline_{code}`, `gs_meta`

Total storage ~750-800KB, well under 5MB limit.

## Source of Truth

`PLAN.md` contains the full spec: stock pool (40 A-shares + 30 US-shares), data structures, UI layout, news event categories, and all 22 features. Reference it when implementing any feature.
