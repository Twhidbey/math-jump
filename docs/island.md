# Math Ninja notes: Aloha Island (the bonus world, world 8)

Part of the code notes; `CLAUDE.md` has the index. Search `index.html` for the names in backticks (line numbers drift).

Owner (Dec 2026): "need a Hawaii world". Chose: a bonus world after the end of the story, surfing as its own way of moving, a full world (3 levels + a boss), the kid's own math mix. The idea: the two brothers' trip together, after the welcome home. Respect: nature and animals only (no gods, spirits, tiki figures or caricature). It is not a volcano world.

## How it is wired in

A real 8th entry at the END of `WORLDS` (key `island`, slot 21-23) and `STAGES` (28-31, own `si` 28-31), so no story stage, `slotOf`, `si` or save moved (no new `layout` number; checked: the maps of stages 0-27 are identical).

- **`STORY_W` = 7, `STORY_N` = 28**: everything that means "the whole story" counts to these, never to `WORLDS.length` / `STAGES.length`: "Kuro is home" is `prog.best[bossOf(STORY_W - 1)]`; the ending after stage 27 (`last` in `finishLevel`); badges (Scroll Keeper, Helping Hands, Two Brothers, Golden Hunter via `goldN()`); December's presents; the walk home; the scroll row; the world map; team play (levels and bosses offered). **A new story world goes before these; a new bonus world after them.**
- **Lock:** `unlockedCount` opens the island only when the story's last boss is beaten; playing the island (with Unlock all on) never opens story levels. `newestStage()` = where Kai stands at home (with Unlock all on he stays in the story until it is finished).
- Belts count its points like any level. Its golden gems show a ★ on the card but do not count for Golden Hunter. Its hungry animals count for Animal Friend.
- No scrolls, story marks, notes or journal page (`placeStory` returns early; the bosses Kai won over still help). Each level wins back a fruit (`FRUIT`: pineapple, coconut, mango; the boss: the basket; `drawScroll` draws them here), won for the beach feast. Kuro waits by the hut at the end (`drawBrotherWaiting`).
- The animals' tows, the reef fish and the time of day are drawing only; no saves changed.
- Not in it: a training room, a lost friend, a Gear Pack chest, a shop shelf, a number-stone bridge, a swing.
- Story pages (`storyPages`) and map label (`MAP_SPOTS`) for the island show only once Kuro is home (map: once it is open).

## Look

One background `bgIsland` (sea, a green mountain far off, palms) at a different **time of day per level** (owner, Dec 28 2026; `skies` + the colour rows in `bgIsland`): Palm Beach early morning (sun just up, mist), Turtle Bay bright midday (under water, `bgBay`), Sunset Surf sunset, the boss dusk. An outrigger canoe on levels 1 and 3. `glowAt` fades to clear (not through black) on the island. `palmTree`, `beachHut`, `islandTable`; gates are bamboo poles tied with rope; pillars are black shore stones; walkers are little crabs (`walkerFor` `crab`; `spd` on the stage = their speed). Song `SONGS.island`. Pictures `SCENES.island` / `SCENES.crab` (`islandScene`, `scBrother`, `feastMat`).

**The water is shallow everywhere:** pit kind `lagoon`; a fall is a splash and Kai is back on the sand (`islandCatch`), never a heart (it looks like the surf water, so it behaves like it).

## Surfing

`surfChunk` in `buildLevel` (Palm Beach and Sunset Surf; Turtle Bay has none): two rides a level (gates 2 and `n - 2`), `SURF_LEN` 54 tiles, three questions each (`SURF_ASK`). It runs on the raft's rails: an `L.rafts` entry with `surf: true`, state in `G.raft`, `raftTarget` / `raftPick` (buttons, keys, tapping the tiles), so everything that waits for the raft waits for this. `surfTick` phases: `board` (Kai hops on by himself), `ride`, `ask`, `slip`, `off`.
- The wave (`surfY`: a hump under the board, height `g.amp`) carries him while he thinks, slower and slower; after about 10 s he holds his place on the rolling wave. No timer.
- **One sea** (owner, Dec 28 2026: "the wave looked patched on ... more continuous ... lower"): along a ride the background is open water too (`surfSpans` in `bgIsland`: no beach, no palms, faded in from both shores), and everything from the horizon to the bottom of the screen takes its colour from one tall gradient (`openSea`). A wave is only the surface rising: light on its shoulder, soft shade behind, one foam line along the whole surface. Crests stay below the horizon. The swell grows from flat water and flattens as he comes in.
- **Each level has its own surf** (`SURF_FEEL`, `rf.feel` = the level's k): Palm Beach small and gentle (16 px, 36 after a right answer), Sunset Surf the bigger one (42 px, 84), and there the crest behind them folds over after a right answer (`waveCurl`: the same water, no pasted tube). Same questions and answers.
- Right (`surfRight`): the wave swells, he shoots ahead near its top along four gems. All three right: a flip onto the sand, 2 more gems.
- Miss (`surfSlip`): the right answer shows (tile turns green, `missPicture`), he slips into chest-deep water, climbs back on, goes on to the next question. Never a heart.
- Kuro surfs one board behind (`drawSurf`). After a ride is done, going back over it is free (no questions).

## Levels

18-21 problems a level (wide screen / phone, where Easy mode is on): Palm Beach 21 / 20 (6 gates, 4 or 3 stepping stones, seal + fish, 6 on the surfboard, 2 bowling, 2 ? boxes), Turtle Bay 21 / 19 (7 gates, 4 or 3 counting bubbles, turtle + leaf, 3 in the dolphin race, 3 clams, 3 or 2 ? boxes), Sunset Surf 19-20 / 18-19 (7 gates, 4 or 3 stones, goose + berries, 6 surf, 1-2 ? boxes). Older kids: one gate is a pattern wall. Palms to brush past (a coconut drops, a gem); Sunset Surf `blowholes`.

## The island's own things (`ISLE`, owner, Dec 28 2026: "make levels more fun ... think other games like mario")

`L.isle` = a list of `{ k, c0, c1, ... }`, placed by `isleChunk` (`ISLE_PLAN`: level, gate) or `seaBuild`, on the island only. Each kind has its handlers in `ISLE[k]`: `tick`, `move` (after Kai's normal move), `ride` (while he is carried: `G.isle`), `target` / `pick` (a question: buttons, keys, taps, through `miniTarget` kind `'isle'`; `isleMark` = Fact Book, streak, gem / right answer shown), `back` / `front` / `pit` (drawing). Nothing else stands in `c0..c1` (`nearGate`, `busy`, `openCol`). One commit each, so any can go.

With math:
- **Dolphin race** (`race`, Turtle Bay, instead of the current tunnel): Kai glides along beside a dolphin; right = he grabs its fin and shoots through a ring of gems; a miss = the dolphin swims a circle round him, then they go on. Three questions. On an upright phone the lane is 66 px deeper (`o.low`), below the question box; the miss picture sits on the sea floor (`L.bay`).
- **Coconut bowling** (`bowl`, Palm Beach, two spots, one question each): bonk (or pick) the right coconut on the log: it rolls and knocks over the driftwood pins (5 gems). Wrong: it thuds down, the right one lights up. May be passed by. While it can be answered the coconuts hop in turn with a woody knock and the pins glow (it was easy to walk past). A head bonk goes through `tapAnswer`, like the buttons (too-fast check, guess count).
- **Outrun the wave** (Sunset Surf's last ride, `rf.chase`, `SURF_CHASE`, `drawChaseWave`): a great breaking wave behind them (`g.gap`); right = well ahead, a miss = it catches Kai and tumbles him into the shallows (no heart). It keeps its distance while he thinks: no clock. (Sunset Surf's first ride has only the small curl, `surfTube`.)
- **Sandcastle** (`castle`): by the hut, a piece for every two right answers, rising as Kai comes near; no misses = a golden flag and a crab. Turtle Bay: a coral garden (a coral per right answer; no misses = a baby turtle).

Just play:
- **Dune slide** (`dune`, Sunset Surf, `duneH` = its shape, not tiles): run up, slide down past gems, fly off the lip (an old plank half buried in it). It is part of the beach (owner: "integrated into sand and surroundings better"): the ground tiles' own colour, speckles and pale top edge carried over it, soft light by the slope, ripples, beach grass, two palms rooted in its far side; in `bgIsland` the far beach swells up behind it, so sea and foam pass behind, and no far palm stands there. **Umbrellas** (`bounce`, Palm Beach): a springy leaf, then three umbrellas; `G.hopV` sets his speed in the air so he comes down on the next one; jump held = much higher. **Gem rush shell** (`conch`, both land levels): touch the big shell, gems pop up ahead for about 7 s. **Secret tide cave** (`tide`, Sunset Surf before the last gate): a hole in black rocks with a lantern and a pirate flag (a golden gem on it) beside it; `tideCave` makes a small level of its own (`L.tide`, `L.vault`, `G.saved`). See below. It can be climbed from both ends: holding left he walks up without sliding.
- **Beach pirates** (owner: "bounce on them, Mario-style"; the island only): walkers with a wooden cutlass (`pirate`, mostly instead of the crabs, each keeps to its own spot), a row of three to bounce along (`crew`), a barrel roller (`roller`; barrels can be jumped or bounced on), a cannon in a rowing boat (`cannon`: slow ball, a red ring where it lands; not while a question is up). Palm Beach has walkers only. `pirateBop`: Kai bounces up and on to the next, the pirate sits dizzy and harmless, a gem (more for a chain). From the side: `hurt()`, so "Never get hurt" and shields count. None in Turtle Bay (it stays peaceful). (Walkers in the story worlds can be landed on too and always could; that is unchanged.) **Forgiving on purpose** (Dec 28 2026): coming down on any part of him is a bounce (`pirateHit`), a small pull to his head while falling (`headPull`), 45 frames of safety after a bounce; only running into his side hurts. Palm Beach's `crew` is one pirate alone, then two, then three in a row; Sunset Surf's is the row of three. **The cannon** never lands a ball while a question is up (it goes pop), aims beside a child who stands still, and rests 400 frames after a hit (600 in Easy mode and for the K skills, with a slower cadence).

**Two traps to remember:** a handler in `L.isle` may swap `L` (in and out of the tide cave), so `isleTick` / `isleMove` stop their loop when it does; and anything that bounces Kai must end a Ground Pound (`endPound`, called by the pads and `isleHop`), or the pound and the bounce hold him in the air for ever.

### The treasure room: the First Mate's duel (owner, Dec 2026: "treasure ... hidden room that you have to battle someone to get to")

The tide cave (50 tiles): gems, then the Captain's **First Mate** (`MATE_SPR`, `ISLE.mate`) fills the way to the treasure chest. A math duel through `miniTarget` (`L.tide` → `isleTarget`; buttons, keys, tiles): three right answers, each a throwing star that lands (three red pips over him). A miss: the right answer shows, he swings his wooden cutlass and Kai hops back, never a heart. No clock. Beaten, he sits down laughing and Kai walks past.
- **Never stuck:** two spouts lead back up (further along the beach): one by the way in, one behind the treasure. Leaving mid-duel and coming back keeps his hits for that visit to the level (`o.cave`); a new visit is a new duel.
- **The chest** (`ISLE.cave`): opens only once he is beaten; gems (15, later visits 10); the first time the **Captain's Hat** rises out of it onto Kai's head (`GEAR.captain`, kept for good; see `docs/badges-gear.md`), Kuro hops for joy (`G.broHop`). Both brothers wait and watch while the hat rises and lands (`hatHold`, 150 frames); then the far spout glows (it glows from the moment the First Mate is beaten).
- Its three questions come on top of the level's own (Sunset Surf: 22-23 on a wide screen, 21-22 on a phone, for a kid who goes in).
- He sits at the feast too, with two of the crew (`drawCrabArena`; on a phone on the brothers' other side).

## Turtle Bay: all under water (owner, Dec 28 2026: "a complete underwater level ... lots of hawaiian fish, turtles, dolphons")

- **Built by the Coral Sea's `seaBuild`** with `L.bay = true` (so swimming, depth gates, clams, the counting bubbles, the current tunnel, ? boxes and the ▼ button come from there, see `docs/sea.md`). Everything different is behind `L.bay`; the Coral Sea is unchanged. The look and extras are together at "Turtle Bay" just before `noFlyHere`.
- **No surf ride and nothing that hurts:** no enemies at all (so no reef fish has to be feared), no rafts, vents or leap island, no dark.
- **The surface never moves** (owner: a surface that rose with the camera "changed depth strangely"): `L.bayY` = row 3 (`BAY_TOP`) everywhere, with a thin strip of midday sky and the mountain above it. Both beaches are tall sand banks up to that height that drop steeply to the sea floor (`BAY_BANK`, `L.bayX0`, `L.bayX1`). `L.water` is only the depth he drifts to (like the deep sea). Within 9 tiles of a beach (`bayShore`) he can come up to the surface, leap, and climb out: swimming against the sand carries him up and hops him onto it (`seaWall`); elsewhere ▲ stops below the question box. The hut is drawn at 0.7 size to fit; no "Get the fruit!" box here (it covered the fruit).
- Every gate is a door: no pattern wall here.
- **Right answers move him:** a sea turtle pulls Kai through the open door (`G.dive`), the dolphin race, a clam opens. `bayTick` (from `petTick`) runs the animal (`G.tow`, `drawTow`). A miss works as in the sea.
- **Twist `turtles`:** three times a sea turtle waits; touching it, Kai holds on for a swoop past gems (`G.hold`, `holdTick`, `honuPath`). No math.
- **Life** (`BAY_PIX`, `bayPic`): yellow tang, butterflyfish, Moorish idol, reef triggerfish (humuhumunukunukuapua'a), parrotfish in schools (`L.life`) that open up around Kai; far off a manta ray, a pod of spinner dolphins, two more that leap out of the water,, a turtle, little fish. Kept off the doors, foods, bubbles, clams and the tunnel. No clownfish: they don't live in Hawaii.
- **Everything solid is coral reef blocks** (owner: "instead of bricks underwater lets do coral reef blocks"): `bayCoral` draws round lumps in pink, orange, cream and purple (`REEF_COLS`) with small coral on the open tops, for rock (`S`), bricks (`B`, always orange: they open), gate walls (`gateKey` 'bay', from the sea floor to one row out of the water) and the drawn legs of the arches (`L.arcs`: only the top is solid; the legs are tinted as if further back). Number doors are white with a thick coloured edge; doors not taken grow shut. The golden gem's cave is open at both ends, so nobody gets stuck.
- **Kai and Kuro wear a mask and snorkel** (`bakeSnorkel`) and lean into the water when they swim (`baySwimPose`, gear leans too: `drawBaySwimmer`). Kuro keeps 48 px behind on Kai's own path (`G.trail`, `G.kuro`, `drawKuroSwim`), walks on the beaches.

## Captain Crab (was "The Big Grumpy Crab")

The pirates' captain (Dec 28 2026): a captain's hat in his sprite; two of the crew walk in and sit down at the mat when he shares (`L.crewT`, `drawCrabArena`). His lines are unchanged.

`BOSS_SPECS.crab`, 7 hits, attack `coco` (a coconut tossed high, then one rolled to jump), entrance `dig`. He took the feast because nobody asked him. After the held-out hand (`runOutro`): "Come and eat with us." / "Me? But I took it all." / Kuro: "I ran off once. They saved me a place." / "Then we share!". Kuro in the arena: `L.bro`, `broTick`, `drawCrabArena` (also the feast on its mat). Win card "Everyone eats!".

## Testing

A save with `best` for 0-27 opens it. A bot can step `update()` by hand: right, jump at walls and gaps, answer with `answerTarget()` / `tapAnswer`.

**Kuro follows the whole level (owner, Dec 28 2026):** on the island `drawGifts` draws the cloak's follower (`followAt(34)`) for every player, cloak or not (the Brother's boost still needs the cloak); not during a surf ride (`G.raft`: he has his own board) or the boss fight (`L.bro`). When Kai stops he stands just beside him, not inside him (`G.broSide`). In Turtle Bay he swims (`drawKuroSwim`). He no longer waits by the hut (`drawBrotherWaiting` is unused).
