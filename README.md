# AFL Fantasy 2027 Team Builder — TEST BUILD

This is an intentionally early test package, created at your request to test the download and app workflow.

## Included
- `index.html`, `style.css`, `app.js`: phone-friendly team builder
- `players.json`: sample of the 2027 AFL player list (not the complete list)
- `pricing_workings.xlsx`: visible calculation notes and sample player pricing

## Squad setup
- Salary cap: $18,400,000
- Magic number: 10,625
- Positions represented as roster slots: DEF 8, MID 10, RUCK 3, FWD 8, utility 1
- Player can be selected once only; dual-position eligibility is supported.
- Search, position filter, sort, affordable-only filter, live spend and export are included.

## Important limitations
- This is **not the finished player database**. It contains a selected sample of names from the AFL 2027 list so you can test the interface.
- The historical 2024/2025 files have not yet been fully matched to every AFL 2027 player in this test build.
- Where the 2026 average/games are sufficient under the 10+ game rule, price is calculated as `round((average × 10,625) / 1,000) × 1,000`.
- Douglas Cochrane and Ethan Drever are included at the first two draft-pick prices ($350,000 and $346,000) for testing.
- Other players without a sufficiently verified price are marked TBC and are excluded from affordable-only results.
- Confirm final squad-slot interpretation and any future changes before treating this as a production app.

## Run locally / GitHub Pages
Upload the files to the root of a GitHub repository and enable GitHub Pages. The app fetches `players.json`, so run it through GitHub Pages or a local web server (opening `index.html` directly as a file may block fetch requests).

## Source
AFL, “Fantasy 2027: Every player, every position”:
https://www.afl.com.au/news/1645224/fantasy-2027-every-player-every-position/
