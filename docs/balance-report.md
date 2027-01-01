# Milestone 2 balance report (30-character pool)
All ratings are unverified fan estimates, not official MCU statistics.

Calibration uses 10,000 games per difficulty with a seeded opportunity-cost draft strategy. Independent verification uses a different seed and 10,000 games per strategy per difficulty (150,000 total, excluding training). "Strategic" selects the stat whose weighted value most exceeds its rarity-weighted expected value, preserving scarce high magic/power selections; skips a below-average roll once. "Greedy" chooses the largest weighted stat and skips weak rolls. "Random" chooses available slots uniformly, without skipping.

| Difficulty | Target | Strategic | Greedy | Random |
| --- | ---: | ---: | ---: | ---: |
| Easy | 80% | 80.2% | 67.3% | 26.6% |
| Normal | 60% | 60.1% | 48.4% | 14.8% |
| Hard | 45% | 45.6% | 35.5% | 9.2% |
| Extreme | 30% | 29.8% | 23.0% | 6.5% |
| Multiversal | 15% | 15.0% | 12.4% | 5.1% |

The opportunity-cost draft outperformed the other two tested strategies in every difficulty. Not a proof of global strategic optimality. Strategic builds averaged ~66.2, greedy ~61.5, random ~43.2. Rank C was most common for strategic plays. SS occurred 13 times in 50,000 strategic games (0.026%).

Exact reachable maximum (dynamic programming over distinct character identities and high-stat synergy flags) is 100: Shuri intelligence 94, Groot strength 83, Iron Man technology 97, Shang-Chi combat 96, Thor power 98, Scarlet Witch magic 100, Captain Marvel speed 98. All seven are distinct and have nonzero roll probability. This is a rare ideal draft, not a promised attainable score on each game. The exact maximum excludes no boss here because all five boss identities are outside the roll pool.

Offsets compensate for differing boss ratings and counters; their individual signs need not be ordered because their combined effect yields the desired difficulty curve. Probabilities are clamped to 5–95%; actual results are one random draw, not dependent on display rounding.

The raw report contains per-rank distributions and skip rates, expected versus sampled win rates, and the maximum-score assignment. Rebalance after milestone 4 adds characters.

Balance figures use an informed automated player with access to ratings, not measured human play under the blind-draft UI. Human win rates can differ.
