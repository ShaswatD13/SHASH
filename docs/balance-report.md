# Milestone 4 balance report (150-character pool)

All ratings are unofficial, unverified fan estimates. Calibration uses 10,000 games per difficulty with a separate training seed; the independent evaluation uses 10,000 games per difficulty per strategy (200,000 games, plus 50,000 calibration games).

The knowledge strategy approximates MCU familiarity with rounded ability estimates and bounded ±12 points of noise; it does not consume the exact values as its decision scores. This is a synthetic model, not measured human performance. The exact-information strategic and greedy baselines are comparisons; random play chooses available slots uniformly and never skips.

| Difficulty | Target | Knowledge model | Strategic (exact) | Greedy (exact) | Random |
| --- | ---: | ---: | ---: | ---: | ---: |
| Easy | 80% | 80.9% | 84.9% | 70.0% | 29.1% |
| Normal | 60% | 59.7% | 64.8% | 50.1% | 15.5% |
| Hard | 45% | 44.0% | 49.7% | 35.5% | 10.2% |
| Extreme | 30% | 31.1% | 35.3% | 24.7% | 7.0% |
| Multiversal | 15% | 15.0% | 17.9% | 13.2% | 5.1% |

Expected knowledge-model win rates are within about 0.5 percentage points of the desired targets, while the actual sampled win rates fluctuate around them. The exact-information strategic baseline outperformed the other three tested strategies at all difficulties. This is not a proof of global optimality.

SS occurred 12 times in 50,000 knowledge-model games (0.024%). An exact dynamic-programming assignment over unique identities and the synergy-threshold masks finds a reachable maximum final score of 100.

### Example maximum-score draft

- Speed: Iron Man (82)
- Magic: Scarlet Witch (100)
- Power: Surtur (100)
- Combat: Thena (98)
- Strength: Sandman (84)
- Technology: Kang the Conqueror (99)
- Intelligence: The Watcher (100)

Every listed identity is distinct, and each has nonzero roll probability. This is an ideal and rare combination; it is not guaranteed. All rank distributions, skip rates and mean scores are in the raw JSON.

The difficulty offsets compensate for the opposing characters and counter rules. The logistic probability remains clamped to 5–95%, and each battle uses one random draw against the same stored probability.

Reproduce with `npm run simulate`. Recalibrate with `node scripts/simulate.mjs --calibrate` after changing the pool, then evaluate on the independent seed. This supersedes the 30-character milestone-2 balance report.
