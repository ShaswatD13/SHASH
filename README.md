# Multiverse Draft (working title)
An unofficial MCU-themed browser game. Milestone 2 includes the playable drafting core, synergy and boss battles, not the full planned release.

## Run locally
Requires Node.js 22 for tests and Python 3 for a static server. No dependencies or backend.

```sh
npm test
npm start
```
Open http://127.0.0.1:4173 in Chrome. Serve the folder over HTTP; JS modules and JSON won't reliably work via file://.

## Play
Choose one of five difficulties. A villain is selected for that tier. On each of seven rounds, select one unlocked stat from a weighted random character. Once per game, skip a roll. A character (including variants of the same person) cannot repeat; the boss is also excluded. Full build gives a weighted base rating, synergy bonus and rank. The encounter screen shows your exact estimated win probability, opponent and counter conditions; Fight resolves it with one random draw.

## Scope and assumptions
- Milestone 1: 30 heroes/characters, five villains, weighted rarity, one skip, no duplicates, seven distinct attributes, deterministic rating/ranking and responsive interface.
- Milestone 2 complete: synergy bonuses, capped counters, logistic win probabilities, battle breakdown, reproducible simulation.
- Milestone 3: encyclopedia, scores, settings, share, animations/sound enhancements; milestone 4: 150 characters, rebalance.
- Every rating is an unofficial, unverified gameplay estimate; evidence titles identify the depicted abilities, not official scores. Difficulty selects the corresponding boss and a calibrated adjustment to the battle edge. Both player and boss use the same rating and synergy rules.
- Temporary title in js/config.js; UI uses a matching temporary visual wordmark. Original geometric placeholder portraits (CSS); system fonts only, no distributed font files, no sounds or third-party images.
- GitHub Pages-compatible static structure. When publishing, create a repository, push the code and configure Pages to deploy from the selected branch root. This project is not affiliated with Marvel or Disney.


## Balance and testing
Run `npm run simulate` to independently reproduce the 150,000-game report. `node scripts/simulate.mjs --calibrate` fits adjustments on a separate seed; review and apply them to `js/config.js` after changing the dataset. See [balance report](docs/balance-report.md) and [raw results](docs/balance-report.json).
