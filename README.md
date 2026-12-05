# AFL Fantasy 2027 Team Builder

A lightweight, static web app for building and exporting a 30-player 2027 AFL Fantasy squad, ready for GitHub Pages.

## Included Files
- `index.html`, `style.css`, `app.js`: Responsive team builder UI and squad logic
- `players.json`: Full 785-player 2027 AFL Fantasy dataset (all 18 clubs + dual-position eligibility)

## Squad & Pricing Rules
- **Salary cap:** $18,400,000
- **Magic number:** 10,625
- **Roster structure (30 players):** 8 DEF, 10 MID, 3 RUCK, 8 FWD, 1 UTILITY
- **10+ games in 2026:** Priced at `round((avg2026 × 10,625) / 1,000) × 1,000`.
- **1–9 games in 2026:** 3% discount per game under 10 applied to the higher of 2025 or 2026 average (flagged `TBC` in `players.json` where 2025 average isn't yet merged, except confirmed official reveals like Connor Rozee at $841,000).
- **0 games in 2026:** 30% discount on 2025 average (e.g., Tom Green & Nic Martin at $725,000), 35% discount if 2 full years out, or draft/rookie pricing ($350,000 Pick #1 down by $4,000 per pick to the $230,000 basement price).

## Deploy to GitHub Pages
1. Create a new repository on GitHub (or open your existing one).
2. Upload `index.html`, `style.css`, `app.js`, `players.json`, and `README.md` to the root of the repository.
3. Go to **Settings → Pages**, select **Deploy from a branch** (`main` / `root`), and click **Save**.
4. Open your live `github.io` URL (note: `fetch('players.json')` requires HTTP/HTTPS via GitHub Pages or a local server rather than double-clicking `index.html`).
