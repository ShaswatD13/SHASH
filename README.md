# Multiverse Draft (working title)
An unofficial MCU-themed browser game. Milestone 3 includes the complete interface, drafting, boss battles, encyclopedia and local saving; roster expansion is pending.

## Run locally
Requires Node.js 22 for tests and Python 3 for a static server. No dependencies or backend.

```sh
npm test
npm start
```
Open http://127.0.0.1:4173 in Chrome. Serve the folder over HTTP; JS modules and JSON won't reliably work via file://.

## Play
Choose one of five difficulties. A villain is selected for that tier. On each of seven rounds, select one unlocked stat from a weighted random character. Once per game, skip a roll. A character (including variants of the same person) cannot repeat; the boss is also excluded. Draft mode hides stat values, rarity, ability hints, selected values and boss rating/counters until all seven picks are locked. The final reveal shows the complete build, each selected or skipped character, and boss details. The encyclopedia remains a separate menu reference. Full build gives a weighted base rating, synergy bonus and rank. The encounter screen shows your exact estimated win probability, opponent and counter conditions; Fight resolves it with one random draw.

## Scope and assumptions
- Milestone 1: 30 heroes/characters, five villains, weighted rarity, one skip, no duplicates, seven distinct attributes, deterministic rating/ranking and responsive interface.
- Milestone 2 complete: synergy bonuses, capped counters, logistic win probabilities, battle breakdown, reproducible simulation.
- Milestone 3 complete: searchable encyclopedia (35 current records, including villains), filters/sorting/comparison, radar chart, history/top 10, settings, copy/share/PNG result, sound effects and motion settings. Milestone 4: 150 draftable characters and rebalance.
- Every rating is an unofficial, unverified gameplay estimate; evidence titles identify the depicted abilities, not official scores. Difficulty selects the corresponding boss and a calibrated adjustment to the battle edge. Both player and boss use the same rating and synergy rules.
- Temporary title in js/config.js; UI uses a matching temporary visual wordmark. Original geometric placeholder portraits (CSS); system fonts only, no distributed font files or third-party images. Short original synthesized UI effects (no soundtrack or samples), muted by default. See [asset manifest](docs/assets.md).
- GitHub Pages-compatible static structure. When publishing, create a repository, push the code and configure Pages to deploy from the selected branch root. This project is not affiliated with Marvel or Disney.


## Balance and testing
Run `npm run simulate` to independently reproduce the 150,000-game report. `node scripts/simulate.mjs --calibrate` fits adjustments on a separate seed; review and apply them to `js/config.js` after changing the dataset. See [balance report](docs/balance-report.md) and [raw results](docs/balance-report.json).

## Local scores and privacy
Completed battles are stored on this browser only (aggregate counts, latest 50 and top 10). No server, network account, tracking or uploaded profiles. Settings are saved automatically. Clearing scores requires confirmation and does not reset preferences. If storage is blocked or invalid, the game keeps working in memory; a notice explains the limitation. Share uses the native Web Share API when supported, otherwise clipboard; Copy also works separately and falls back to a selectable text field. Download card generates a PNG entirely on-device.
