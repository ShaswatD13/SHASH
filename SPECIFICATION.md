Prompt: MCU Character Builder Game
Copy everything below into your AI coding tool.
Role and goal
You are a senior front-end developer and game designer. Build a playable, responsive browser game in which the player assembles a superhero from the stats of randomly rolled MCU characters, then fights a villain. The title is temporary and lives in config.js.
How to work
Build in milestones. After each one, run the tests, report what works and what does not, and wait for my approval.
1.  A playable core with 30 characters and 5 villains: roll, pick, skip, rating, result.
2.  Synergies, battle system and tests.
3.  Full interface, encyclopedia, high scores, sharing, sound and animation.
4.  Expand to 150 characters in batches of 30, then rebalance.
Ask me only when a choice would be expensive to reverse. Otherwise decide and record the assumption in the README.
Constraints
• HTML, CSS and vanilla ES modules. Data in JSON, saves in LocalStorage.
• No backend, login, paid API or framework. Must deploy to GitHub Pages.
• Document how to run it on a local server.
• Keep game logic separate from the interface so it can be tested with node --test.
Game rules
1.  The player chooses a difficulty, and a villain from that tier is revealed.
2.  There are seven empty slots: Strength, Speed, Magic, Combat, Technology, Intelligence, Power.
3.  Each round, an animated roulette reveals a character. The player locks exactly one open attribute from it.
4.  One skip per game rerolls the current character without using a round, so there are at most 8 rolls.
5.  No person appears twice in a game, including other versions of them. Give each record a shared characterId.
6.  After seven picks, show the rating, then run the battle.
Rarity
Pick a rarity first, then a character within it: Common 35%, Uncommon 25%, Rare 20%, Epic 12%, Legendary 6%, Mythic 2%. Redistribute the share of any empty tier. Rarity reflects overall strength, not popularity.
Rating
Base = Strength 15% + Speed 10% + Magic 15% + Combat 15% + Technology 10% + Intelligence 10% + Power 25%.
Synergies give +2 each when both stats are 85 or higher, capped at +5 in total:
• Warrior Instinct: Strength and Combat
• Technological Genius: Intelligence and Technology
• Mystic Overlord: Magic and Power
• Lightning Reflexes: Speed and Combat
• Unstoppable Force: Strength and Power
• Arcane Mastermind: Intelligence and Magic
Final = min(100, Base + synergy). Ranks by minimum score: SS 95, S 90, A 80, B 70, C 55, D 40, E below 40. Do not round before ranking.
Battle
• Rate villains with the same formula.
• Each villain defines its counters as data, for example “Magic 80+ gives +5”. The net counter modifier is limited to ±10.
• Edge = player Final − villain rating + counters + difficulty offset.
• Win chance = 1 / (1 + e^(−Edge / 8)), limited to 5–95%.
• Show that chance, then decide the result with one random draw against it.
• Explain the result using the largest stat gaps and the counters that applied.
Tune the offsets so that a sensible automated player wins about 80% on Easy, 60% on Normal, 45% on Hard, 30% on Extreme and 15% on Multiversal.
Character data
Each record has: id, characterId, name, version, universe, category, rarity, description, seven stats (0–100), abilities, evidence, themeColor.
• Use only MCU film and series feats, never comic feats. Label variants and animated versions.
• Evidence names the title where the feat happens. If you are not sure, mark the rating “unverified” rather than inventing a feat.
• Scale: 95–100 cosmic, 85–94 extreme, 70–84 elite, 50–69 enhanced, 30–49 peak human, 10–29 ordinary, 0–9 none.
• State that all ratings are fan estimates for gameplay.
Screens
• Main menu: play, difficulty, how to play, encyclopedia, high scores, settings.
• Game: villain, character card and the seven slots, side by side on desktop and stacked on mobile.
• Results: rank, base, synergy, final, radar chart, each pick and its source character, battle explanation, personal best, share, replay, menu.
• Encyclopedia: search, filter, sort and compare, using the same JSON as the game.
Look and accessibility
Dark cinematic style: obsidian background with crimson and gold accents. Rarity colours are silver, green, blue, purple, gold and iridescent, always with a text label too. Support keyboard play, visible focus, good contrast, reduced motion and a mute toggle. No horizontal scrolling on mobile.
Assets and legal
Do not use or link Marvel images. Generate placeholder portraits with CSS or SVG that can be swapped later. List the licence of every font and sound. Show an unofficial fan project disclaimer.
Done means
• Every button works and there are no TODOs in the game logic.
• Tests cover slot locking, the single skip, no repeats, rarity odds, rank boundaries, probability limits, data validity and saved scores.
• Bad or missing data, blocked storage and double clicks are handled.
• A simulation of 10,000 games per difficulty reports win rates, rank spread and dominant strategies. Say whether rank SS is actually reachable.
• The README covers setup, customisation and deployment.
Start with milestone 1 now.

