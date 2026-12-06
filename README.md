# AFL Fantasy 2027 Team Builder

## Files
- `index.html` — the responsive team picker app.
- `players.json` — 785 player/team entries, with positions, averages, games, 2027 prices and pricing basis.

## Install on GitHub Pages
1. Create or open your GitHub repository.
2. Upload `index.html` and `players.json` into the repository's top-level folder (the same folder).
3. Commit the changes.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
6. Open the GitHub Pages URL shown on that page.

## Team structure
- On-field: 6 DEF, 8 MID, 2 RUCK, 6 FWD.
- Bench at the bottom: 2 DEF, 2 MID, 1 RUCK, 2 FWD.
- Utility at the very bottom: 1 player of any position.
- Total: 30 players.
- Salary cap: $18,400,000.

## Features
- Draft/pick in any order.
- Player search by name or club.
- Position filters; dual-position players are eligible in either listed position.
- Sort by average or price.
- Optional filter to show only players affordable within the remaining cap.
- Over-budget players are disabled.
- Live squad cost, remaining cap and player count.
- Squad saved automatically in the same browser.
- Copy squad to clipboard.
- Responsive mobile layout.

The app reads player prices and player eligibility from `players.json`. Keep both files in the same folder.
