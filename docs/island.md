# Math Ninja notes: Aloha Island (the bonus world, world 8)

Part of the code notes; `CLAUDE.md` has the index. Search `index.html` for the names in backticks (line numbers drift).

Owner (Dec 2026): "need a Hawaii world". Chose: a bonus world after the end of the story, surfing as its own way of moving, a full world (3 levels + a boss), the kid's own math mix. The idea: the two brothers' trip together, after the welcome home. Respect: nature and animals only (no gods, spirits, tiki figures or caricature). It is not a volcano world.

## How it is wired in

A real 8th entry at the END of `WORLDS` (key `island`, slot 21-23) and `STAGES` (28-31, own `si` 28-31), so no story stage, `slotOf`, `si` or save moved (no new `layout` number; checked: the maps of stages 0-27 are identical).

- **`STORY_W` = 7, `STORY_N` = 28**: everything that means "the whole story" counts to these, never to `WORLDS.length` / `STAGES.length`: "Kuro is home" is `prog.best[bossOf(STORY_W - 1)]`; the ending after stage 27 (`last` in `finishLevel`); badges (Scroll Keeper, Helping Hands, Two Brothers, Golden Hunter via `goldN()`); December's presents; the walk home; the scroll row; the world map; team play (levels and bosses offered). **A new story world goes before these; a new bonus world after them.**
- **Lock:** `unlockedCount` opens the island only when the story's last boss is beaten; playing the island (with Unlock all on) never opens story levels. `newestStage()` = where Kai stands at home (with Unlock all on he stays in the story until it is finished).
- Belts count its points like any level. Its golden gems show a ★ on the card but do not count for Golden Hunter. Its hungry animals count for Animal Friend.
- No scrolls, story marks, notes or journal page (`placeStory` returns early; the bosses Kai won over still help). Each level wins back a fruit (`FRUIT`: pineapple, coconut, mango; the boss: the basket; `drawScroll` draws them here), won for the beach feast. Kuro waits by the hut at the end (`drawBrotherWaiting`).
- Not in it: a training room, a lost friend, a Gear Pack chest, a shop shelf, a number-stone bridge, a swing.
- Story pages (`storyPages`) and map label (`MAP_SPOTS`) for the island show only once Kuro is home (map: once it is open).

## Look

One background `bgIsland` (sea, a green mountain far off, palms). Small touches: outrigger canoe (Palm Beach), turtles in the bay (Turtle Bay), low sun (Sunset Surf), dusk (boss). `palmTree`, `beachHut`, `islandTable`; gates are bamboo poles tied with rope; pillars are black shore stones; walkers are little crabs (`walkerFor` `crab`; `spd` on the stage = their speed). Song `SONGS.island`. Pictures `SCENES.island` / `SCENES.crab` (`islandScene`, `scBrother`, `feastMat`).

**The water is shallow everywhere:** pit kind `lagoon`; a fall is a splash and Kai is back on the sand (`islandCatch`), never a heart (it looks like the surf water, so it behaves like it).

## Surfing

`surfChunk` in `buildLevel`: two rides a level (gates 2 and `n - 2`), `SURF_LEN` 54 tiles, three questions each (`SURF_ASK`). It runs on the raft's rails: an `L.rafts` entry with `surf: true`, state in `G.raft`, `raftTarget` / `raftPick` (buttons, keys, tapping the tiles), so everything that waits for the raft waits for this. `surfTick` phases: `board` (Kai hops on by himself), `ride`, `ask`, `slip`, `off`.
- The wave (`surfY`: a hump under the board, height `g.amp`) carries him while he thinks, slower and slower; after about 10 s he holds his place on the rolling wave. No timer.
- Right (`surfRight`): the wave swells, he shoots ahead near its top along four gems. All three right: a flip onto the sand, 2 more gems.
- Miss (`surfSlip`): the right answer shows (tile turns green, `missPicture`), he slips into chest-deep water, climbs back on, goes on to the next question. Never a heart.
- Kuro surfs one board behind (`drawSurf`). After a ride is done, going back over it is free (no questions).

## Levels

About 20-22 problems: 6 gates (Palm Beach) or 7, 4 stepping stones, an animal, 6 on the surfboard, 2-3 math ? boxes (older kids: one gate is a pattern wall). Palm Beach: palms to brush past (a coconut drops, a gem), seal + fish. Turtle Bay: twist `turtles` (wide pools, a big turtle to ride, `bayTurtle`), sea turtle + leaf. Sunset Surf: `blowholes` (spouts that lift Kai), a nene (the island's wild goose) + berries.

## The Big Grumpy Crab

`BOSS_SPECS.crab`, 7 hits, attack `coco` (a coconut tossed high, then one rolled to jump), entrance `dig`. He took the feast because nobody asked him. After the held-out hand (`runOutro`): "Come and eat with us." / "Me? But I took it all." / Kuro: "I ran off once. They saved me a place." / "Then we share!". Kuro in the arena: `L.bro`, `broTick`, `drawCrabArena` (also the feast on its mat). Win card "Everyone eats!".

## Testing

A save with `best` for 0-27 opens it. A bot can step `update()` by hand: right, jump at walls and gaps, answer with `answerTarget()` / `tapAnswer`.

**Kuro follows the whole level (owner, Dec 28 2026):** on the island `drawGifts` draws the cloak's follower (`followAt(34)`) for every player, cloak or not (the Brother's boost still needs the cloak); not during a surf ride (`G.raft`: he has his own board) or the boss fight (`L.bro`). He no longer waits by the hut (`drawBrotherWaiting` is unused).
