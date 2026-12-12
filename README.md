# Rainbow Rooms

A single-screen platformer with four ways to play. **Classic** starts 45 rooms in nine colour chapters. **Afterglow** starts 15 night rooms where your last jump becomes a bridge. **Encore** adds eight rooms where you play alongside recordings of yourself. **Orbit** adds eight planetary systems with their own gravity.

Open `index.html` to play any mode. Everything runs in the browser without a build step or downloaded assets. The [original online game](https://roboash.github.io/rainbow-rooms/) is maintained separately.

## Run it

Double-click `index.html`, drag it into a browser, or serve the folder:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Best played in a desktop browser. On a phone or tablet, landscape orientation gives the room more space, and touch controls appear automatically.

## Switching modes and hints

Choose **Classic**, **Afterglow**, **Encore** or **Orbit** on the title screen. On a keyboard, use `←` or `→` to choose, then `Enter` or `Space` to play. Each card shows the room count and your best time once you finish that mode.

Choose **Quit** during a run or **Back to Main Menu** after a win to switch modes. Switching starts a new run.

**Game hints** starts off. Turn it on from the title or pause screen to see clues in the first three Classic rooms and every room in the other modes. The browser remembers your choice across modes.

## Controls

| Action | Keys |
| --- | --- |
| Move | `←` `→` or `A` `D` |
| Jump | `Space`, `W`, or `↑` |
| Short hop | Tap jump briefly. Orbit uses a fixed launch speed. |
| Restart room | `R` in Classic, Afterglow and Orbit, `T` in Encore |
| Pause / resume | `Esc`, `P`, or the pause button |
| Quit to menu | The **Quit** button beside the room number |
| Mute | `M` |
| Start / play again | `Space`, `Enter`, or tap |

On touchscreens the controls sit below the room. Hold `←` or `→` to move and tap or hold `↑` to jump.

## Afterglow

Choose **Afterglow** on the title screen or [start the chapter directly](./index.html?chapter=afterglow). Make a running jump. When you land, walk back up your glowing trail. Your next landing replaces it.

| Room | Puzzle |
| --- | --- |
| Turn Back | Jump right, walk back up the arc and leap left to the door. |
| Second Wind | Turn at the crest and jump to the higher ledge. |
| Stardrop | Catch the falling star on the right slope and roll it onto the switch. |
| Backspin | Shift your takeoff so the star rolls left. |
| Daybreak | Light the switch and climb the same arc to reach the door. |
| High Note | Leap off the trail to grab the key and clear the long spike bed. |
| Undertow | Send the star left, then climb right and clear the upper spikes. |
| Moon Ferry | Board a moving platform from the crest and ride it to the high ledge. |
| Gemini | Roll two stars right, one jump per switch. |
| Boomerang | Cross the same spikes twice, sending a star each way. |
| Parallax | Send the stars to opposite edges and climb back to the middle. |
| The Loft | Reach the balcony and draw a new ramp for the upstairs star. |
| Night Train | Send the star back, board the ferry and jump for the key mid-ride. |
| Switchback | Roll the first star right, then climb left to reverse direction upstairs. |
| Constellation | Light three plates across two floors and catch the key on the final leap. |

The dotted line marks the active star. Move the peak of your jump to the other side of the line to change which way it rolls. A miss drops the star again. When a plate turns green, the next star waits for a new jump on its floor. Collect any keys and light every plate to unlock the door. Dying resets that room.

Classic and Afterglow keep separate best times. The 15-room chapter starts a fresh record and leaves the old five-room time in browser storage.

## Encore

[Play Encore](./index.html?chapter=encore) or practise a single room with `?chapter=encore&room=4` (zero-based). Full runs have their own best time. Recording another take keeps the clock running.

- **Save echo** (`R`) rewinds the room. Your echo replays the take from your first move or jump, then holds its final pose, even in midair. Each room has one to three recording slots.
- **Retry** (`T`) starts the take over with your echoes intact. Dying does the same. **Undo** (`Z`) removes the last echo and rewinds.
- Jump onto an echo from above. It can carry you. Echoes also collect keys, hold numbered pads and play notes. A pad lights the matching balcony while occupied.
- Two different performers must touch matching notes within half a second of one another. Dots under the notes identify each pair. The door needs every pair, every key and all pads held at once.

| Room | Challenge |
| --- | --- |
| Split Bill | Two side stages control the route to the key. |
| Air Steps | Turn short jumps into a staircase over the pit. |
| Crossfade | Open a return path above the starting point. |
| Mirror Duet | Play two pairs of notes with one recording. |
| Two Voices | Synchronise two routes at different heights. |
| Refrain | Collect both keys during a three-part duet. |
| High Wire | Combine a duet, two pads and a suspended step. |
| Curtain Call | Hold both wings, meet on the bridge and ride a jump. |

## Orbit

[Start Orbit](./index.html?chapter=orbit) or [try Gravity Well](./index.html?chapter=orbit&room=4) in practice. Collect every gold star, then land on the planet with the door and walk through it. Each room resets its stars if you hit a red reef, fall into a gravity well or leave the screen.

- Hold right to run clockwise around a planet, left to run anticlockwise. The touch buttons show the same rotations.
- Stop and jump to launch straight out from the surface. A running jump carries some sideways speed. Left and right in flight steer along the tangent at takeoff.
- Every planet and gravity well pulls on you. Turn on **Game hints** for a dotted projection of where a jump would go if you kept the same direction held.

| Room | Challenge |
| --- | --- |
| First Light | Cross to the ringed planet and find the star underneath. |
| Skyhook | Climb to a high moon and launch off the far side. |
| Red Tide | Pick a landing spot clear of the red reefs. |
| Homecoming | Visit both outer worlds and return to the starting planet. |
| Gravity Well | Bend a jump around the dark centre. |
| Pinwheel | Thread a route between four worlds with reefs on the inner two. |
| Dark Matter | Bring both stars back past a gravity well. |
| Grand Tour | Visit all five planets and return to the first. |

## Classic colour chapters

Rooms are coloured in blocks of five:

| Rooms | Chapter | Rooms in it |
| --- | --- | --- |
| 1–5 | red | Dawn, Vermillion, Scarlet, Ember, Rust |
| 6–10 | orange | Amber, Marigold, Copper, Tangerine, Ochre |
| 11–15 | yellow | Honeycomb, Goldthread, Gilded, Sunspill, Sunflower |
| 16–20 | green | Mint, Fern, Neon, Limewire, Eucalyptus |
| 21–25 | blue | Turquoise, Sky, Abyss, Ocean, Cerulean |
| 26–30 | purple | Amethyst, Dark Purple, Plum, Lilac, Lavender |
| 31–35 | pink | Watermelon Pink, Light Pink, Dark Pink, Hot Pink, Rose |
| 36–40 | brown | Beige-Brown, Dark Brown, Chestnut, Walnut, Umber |
| 41–45 | grey | Light Grey, Dark Grey, Slate Grey, Ash Grey, Charcoal |

Every room is monochrome — one hue drives the background, geometry, hazards, player, door and HUD. Each five-room chapter shares a hue family, but the hue shifts within the chapter and rooms alternate deep/pale palettes, so no two rooms read alike. Some rooms are also pinned to a hand-picked hue so the colour matches the room's name exactly (for example Ochre at hue 36, and every pink at its true pink hue).

## The rooms

| # | Room | Colour | Difficulty | Challenge |
| --- | --- | --- | --- | --- |
| 1 | Dawn | Red | 1/45 | Move, jump one spike strip, reach the door |
| 2 | Vermillion | Red | 2/45 | Clear a gap, then a spike strip |
| 3 | Scarlet | Red | 3/45 | Climb a low step, cross spikes, scale the tower |
| 4 | Ember | Red | 4/45 | Catch a moving platform over a spike-lined pit |
| 5 | Rust | Red | 5/45 | Two narrow pillars over a long pit |
| 6 | Amber | Orange | 6/45 | Wait for the lift, ride it over a wide pit |
| 7 | Marigold | Orange | 7/45 | Spike hop, timed moving platform, tall staircase |
| 8 | Copper | Orange | 8/45 | Chain two moving platforms over one long pit |
| 9 | Tangerine | Orange | 9/45 | Three climbing steps, three spike strips, raised door |
| 10 | Ochre | Ochre | 10/45 | Spike opening, fast mover, narrow platforms, pedestal door |
| 11 | Honeycomb | Honey Gold | 11/45 | Forgiving minimaze: wide step, wall, ledge, tall tunnel, one spike hop |
| 12 | Goldthread | Gold | 12/45 | Precision: low tunnel spike, narrow platforms close to spikes, tap-light overhead gap |
| 13 | Gilded | Gilded Gold | 13/45 | Three narrow floating ledges over an open floor (no spikes) |
| 14 | Sunspill | Sunlight Yellow | 14/45 | Long flat ground with two 4-spike jumps, one with a half-size spike |
| 15 | Sunflower | Sunflower Yellow | 15/45 | Two routes: the upper tunnel's floor is a hidden spike bed (appears at 5 body widths) — take the low path |
| 16 | Mint | Mint | 16/45 | Two floating platforms, each with a spike on both sides — land in the middle |
| 17 | Fern | Deep Fern Green | 17/45 | Ride a moving lift across a dark pit |
| 18 | Neon | Fluorescent Green | 18/45 | Climb three solid neon pillars between ground spikes |
| 19 | Limewire | Lime | 19/45 | Tight jump across a spike-filled gap between two block pillars |
| 20 | Eucalyptus | Eucalyptus Green | 20/45 | Spiked final pillar: ride the mover, jump for the key, then cross |
| 21 | Turquoise | Turquoise | 21/45 | Ride a short platform across the gap and hop the double spike it passes under |
| 22 | Sky | Sky Blue | 22/45 | Climb three pillars past player-sized blocks with spikes hanging beneath them |
| 23 | Abyss | Deep Indigo | 23/45 | High-jump a narrow spike-topped pillar between the islands |
| 24 | Ocean | Ocean Blue | 24/45 | Ride a moving platform across open water |
| 25 | Cerulean | Cerulean Blue | 25/45 | Staircase of blocks between three spike strips |
| 26 | Amethyst | Amethyst | 26/45 | Jump two gaps and hop the spike on the middle block |
| 27 | Dark Purple | Dark Purple | 27/45 | Climb three pillars, each with a spike in its middle |
| 28 | Plum | Plum | 28/45 | Three sideways platforms, then jump up to the raised door |
| 29 | Lilac | Lilac | 29/45 | Triple spikes either side of a slab with an upside-down spike wall beneath it — duck, never jump |
| 30 | Lavender | Lavender | 30/45 | Climb four ascending pillars to the top |
| 31 | Watermelon Pink | Watermelon Pink | 31/45 | Spike strips with stepping blocks between them — or take the high route over two of them |
| 32 | Light Pink | Light Pink | 32/45 | Floating pads over open air — overshoot and you fall |
| 33 | Dark Pink | Dark Pink | 33/45 | Chained movers over a chasm, then a four-spike jump to the door |
| 34 | Hot Pink | Hot Pink | 34/45 | Low ceilings with hanging spikes; single narrow ground spikes to hop |
| 35 | Rose | Rose | 35/45 | The finale of the pink chapter: pillar, hidden trap, corridor and spike |
| 36 | Beige-Brown | Beige-Brown | 36/45 | Three rising stones, each with a spike on its far end |
| 37 | Dark Brown | Dark Brown | 37/45 | Three narrow pads climbing over open air |
| 38 | Chestnut | Chestnut | 38/45 | A huge chasm crossed by three chained moving platforms |
| 39 | Walnut | Walnut | 39/45 | Ceiling gauntlet: crawl under hanging spikes, hop ground spikes in the open |
| 40 | Umber | Umber | 40/45 | High-jump pillar, corridor, hidden trap and mover |
| 41 | Light Grey | Light Grey | 41/45 | Three rising steps, each with a spike to hop |
| 42 | Dark Grey | Dark Grey | 42/45 | Precision pads climbing over open air |
| 43 | Slate Grey | Slate Grey | 43/45 | A wide chasm crossed by three chained moving platforms |
| 44 | Ash Grey | Ash Grey | 44/45 | Ceiling maze — duck under slabs with spikes beneath |
| 45 | Charcoal | Charcoal | 45/45 | The grey finale: pillar, corridor, hidden trap, mover |

### Honeycomb minimaze (room 11)

The minimaze is deliberately forgiving. Every landing platform is wide, the route hint is **UP · OVER · UNDER**, and the final tunnel is tall enough for a normal run-jump over the last spike:

1. Jump onto the wide low step.
2. Climb the wall and cross the ledge.
3. Drop down and go under the hanging block.
4. Hop the spike in the tall tunnel, then reach the door.

### Goldthread precision

Room 12 is all about small inputs and tight landings:

1. Short-hop the spike in the low tunnel.
2. Run-jump onto the narrow platform surrounded by spikes.
3. **Tap lightly** from that platform to clear the spikes and fit under the low overhead block — a full jump hits the overhead.
4. Drop past the last spikes and reach the door.

The overhead block leaves an 80px window above the second platform. The jump is possible with a light tap (a 40ms hold works); a full jump will hit the block.

### Sunflower — the hidden spike bed

Room 15 forks at the end. The **upper tunnel** (on top of the crawl ledge) looks like the clean route, but its entire middle floor is a bed of spikes — a continuous row from x 690 to 850, leaving only a small lip at each end.

It is **invisible until you are five body widths away (120px)**, then it fades in. By then you must take the **lower path** along the floor, which runs beneath the ledge.

The reveal only triggers in the tunnel corridor itself: a player walking the lower route stays hidden from it, and the trap is inert until it has appeared, so a distant glance never kills you.

### Eucalyptus — the key and the spiked pillar

The final room ends with a twist. The last pillar is carpeted with spikes, so you cannot simply walk to the door:

1. Ride the moving platform and climb the three floating steps.
2. From the top step, jump right to grab the **key** hanging in the air.
3. The moment the key is collected, **every spike on the final pillar vanishes** in a burst.
4. Drop onto the cleared pillar and walk to the door.

Keys are a small general system: a level can define `keys`, and any spike tagged with a matching `gate` disappears when that key is taken. The key floats, bobs, glows in the room's palette, and has its own pickup sound.

### Gilded — three narrow ledges

Pure air control, with no hazards underneath: Three platforms float above a spike floor, and each one is **48px wide — exactly twice the 24px player**.

1. Run to the very edge of the starting platform and jump onto the first ledge.
2. Jump again from the ledge edge to the second ledge (placed at your jump's apex).
3. Jump once more down to the far floor, then walk to the door.

The floor has no spikes, so a missed jump is just a walk back.

Because the ledges are only twice your width, you have roughly one player-width of landing margin on each. There is a `gold` palette mode behind this room: a single warm metallic hue with bright gold highlights on the platforms and spikes.

### Sunspill — four, then four with one short

A long flat run with nothing to climb. Two spike strips sit on the ground, both **four spikes wide**:

1. Four full-size spikes (112px).
2. Four spikes where the **second one is half size** — a short spike tucked between the tall ones.

A full running jump covers about 230px, so both clear comfortably as long as you take off before the spikes rather than at their edge. The half-size spike is only cosmetic danger: the strip's hitbox still covers the full run of spikes, so you can't squeeze through the gap.

Spike strips can now take an explicit `pattern` of heights (`1` = full, `0.5` = half), which is how the short spike is defined. There is a `sun` palette mode behind this room: a bright, even solar hue with a warm sky and golden-white light.

### The green chapter (16-20)

Five rooms, five greens, each spaced ~12 degrees apart so no two read alike:

- **16 Mint** — soft mint green. Two floating platforms, each with a spike on **both** sides, so the only safe landing is the middle.
- **17 Fern** — deep fern green. A moving lift carries you over a dark pit.
- **18 Neon** — fluorescent green. Three solid pillars rising off-screen to climb, with ground spikes between them.
- **19 Limewire** — dayglo lime. Two block hops and two long spike strips, one with a half-size spike.
- **20 Eucalyptus** — eucalyptus green. A moving platform, three floating steps, and a key that disarms the spiked final pillar.

Each uses the same one-colour palette generator, just with its own hue and saturation/lightness character (see the `GREEN_MODES` table in `index.html`).

### The blue chapter (21-25)

Five rooms, five blues, spread from teal to deep indigo:

- **21 Turquoise** — green-leaning teal-blue. A block and a spike over a broken floor.
- **22 Sky** — pale sky blue. Three pillars to climb, with a player-sized block hanging over each floating pillar and a spike beneath it.
- **23 Abyss** — deep indigo. A narrow spike-topped pillar stands between two floating pillars; clearing it takes a high jump.
- **24 Ocean** — mid ocean blue. A moving platform across open water.
- **25 Cerulean** — rich cerulean. A staircase of blocks between spike strips.

### The purple chapter (26-30)

Five purples, spread from blue-leaning lavender to red-leaning plum:

- **26 Amethyst** — gemstone violet. Two gaps to jump and a spike sitting on the middle block.
- **27 Dark Purple** — dark, saturated purple. Three pillars to climb, each with a spike in its middle.
- **28 Plum** — bright, red-leaning plum. Three sideways platforms in a row, then a jump up to the raised door.
- **29 Lilac** — pale pinkish purple. Triple spikes either side of a slab, with an upside-down spike wall hanging beneath it.
- **30 Lavender** — pale blue-leaning violet. Four ascending pillars to climb to the top.

### The pink chapter (31-35)

Five pinks, the hardest chapter, running from soft ballet pink to deep rose:

- **31 Watermelon Pink** — juicy red-pink. Narrow stepping blocks with a spike strip in every gap.
- **32 Light Pink** — soft ballet pink. Floating pads over open air; overshoot and you fall.
- **33 Dark Pink** — deep saturated pink. A wide chasm crossed by two moving platforms, then a four-spike strip you must clear in one jump before the door.
- **34 Hot Pink** — vivid magenta-pink. Low ceilings with spikes hanging underneath, between ground spikes.
- **35 Rose** — deep rose. The finale: a narrow pillar to high-jump, a spike corridor, a crushing ceiling and a hidden trap.

### Watermelon Pink — the block shortcut (room 31)

Room 31 looks like a flat gauntlet: four spike strips on continuous ground, with three stepping blocks standing between them. You can hop all four spikes along the floor — or you can take the high route and skip half of them.

The three blocks sit at **250–330 (top 400)**, **470–550 (top 370)** and **690–770 (top 340)**, and each one is placed just past a spike strip:

1. Hop the **first** spike on the ground as normal (160–224).
2. Land on **block 1** instead of coming back down to the floor.
3. Jump block 1 → block 2. You sail **over the second spike** at block height.
4. Jump block 2 → block 3, clearing the **third spike** the same way.
5. From block 3, one jump carries you past the fourth spike and lands you at the door.

So the shortcut clears **two of the four spike hops for free**, plus the last one on the way to the door — one ground hop instead of four.

The floor route still works if you prefer it; the blocks are optional. The high route is faster but leaves less margin, because each block is only 80px wide and you are landing on a raised edge rather than flat ground.

### Hidden spike traps

A spike can carry `revealNear` (and optionally `revealTo`) to become a trap. It is **invisible and inert** until the player comes within that distance, then it fades in — so a distant glance never kills you, and the trap only becomes deadly once it has appeared.

Distance is measured to the **nearest edge** of the strip, not its centre (otherwise a player standing on a wide strip reads as "far" once they pass the middle and the trap flickers). The reveal is also **corridor-aware**: it only triggers at the strip's own height, so a player walking a lower route stays hidden from it.

Room 15 uses this for a spike bed in its upper tunnel, revealed at five body widths.

### Hanging spikes

Any spike can be flipped with `flip: true`. It then hangs **downward** from its `base`, and its hitbox extends below that line rather than above it. Room 29 uses this for a spike wall hanging from the underside of a ceiling slab, and room 34 uses it for spikes beneath low ceilings.

This is how those rooms force you to duck rather than jump: the spikes reach low enough to punish a jump but leave enough clearance to walk under.

### The brown chapter (36-40)

Five browns, the hardest chapter. Brown covers a narrow hue band, so each room carries its own named palette mode (`BROWN_MODES` in `index.html`) which varies lightness and saturation as well as hue:

- **36 Beige-Brown** — light, sandy. Three rising stones, each with a spike on its far end, placed exactly where the jump arc comes down.
- **37 Dark Brown** — dark chocolate. Three narrow pads climbing over open air.
- **38 Chestnut** — red-brown. A huge chasm crossed by three moving platforms you must chain.
- **39 Walnut** — grey-brown, dark. A ceiling gauntlet: crawl under hanging spikes, hop ground spikes in the open stretches.
- **40 Umber** — deep earthy. The hardest room: a high-jump pillar, a spike corridor with a hidden trap, and a moving platform.

### The grey chapter (41-45)

Five greys. Grey has no hue, so lightness is the only variable — each room carries its own named palette mode (`GREY_MODES` in `index.html`) spaced across the range, with a faint hue tint on slate (blue) and ash (warm) so they do not look flat:

- **41 Light Grey** — very light neutral. Three rising steps, each with a spike to hop.
- **42 Dark Grey** — dark charcoal. Precision pads climbing over open air.
- **43 Slate Grey** — mid grey, blue lean. A wide chasm crossed by three chained movers.
- **44 Ash Grey** — pale warm grey. A ceiling maze: duck under slabs with spikes beneath.
- **45 Charcoal** — deep grey. The chapter finale: high-jump pillar, spike corridor with a hidden trap, and a mover.

## Background

The menu and victory screens use a full-screen rainbow. The **playing screens** use a mint green background scattered with small colourful **curly, wrinkly blobs** — wobbly hand-drawn outlines, open squiggles and blobby peanuts. There are no triangles, squares or hexagons.

Shapes are scattered across the whole screen but **never overlap each other** — each one records its true maximum extent (including the wobble of its outline) and any candidate that would touch an existing shape is rejected. They are also **kept clear of every level object** — platforms, spikes, moving platforms, the door and the spawn point are all computed per room and excluded, so nothing is ever drawn behind something you need to see.

The in-room HUD (room number, room name, progress ticks, timer and death count) is drawn in **black** with a soft white halo so it stays legible over the light mint background.

## Notes on the build

- Single-file HTML + canvas. Logical resolution 960×540, scaled to fit the window at up to 2× DPR.
- Fixed 120 Hz physics step with coyote time (0.1 s), jump buffering (0.12 s), a variable-height jump, and squash/stretch on landing. Releasing jump early cuts the rise hard (3.1x gravity), so height is set by how long you hold: a brief tap gives a small hop, and you need roughly a third of a second for full height. Measured rise by hold time: 40ms = 65px, 120ms = 96px, 200ms = 117px, 320ms+ = 129px (full).
- Collision is AABB. Moving platforms are one-way (land on top, no side clipping) and carry the player.
- Every room palette (background, geometry, hazards, player, door, HUD) is generated from a single hue with lightness/saturation ramps. Every room is checked by sampling its rendered background: each must match its name AND be visually distinct from all other rooms (no two rooms share a similar hue at a similar brightness).
- Room colours come from `GROUP_HUES` (five-room hue chapters by room index), with each room keeping the palette mode it declares (deep / pale, plus the special gold, sun, mint and green modes). The blue, purple and pink chapters are then pinned to hand-picked hues via `BLUE_CHAPTER`, `PURPLE_CHAPTER` and `PINK_CHAPTER`, and room 10 (Ochre) is pinned to orange so its colour matches its name.
- Hazards: spike strips can have a `pattern` of heights (`1` = full, `0.5` = half), can be **flipped** to hang downward, and can be **hidden traps** that reveal at a set distance. A spike tagged with a `gate` disappears when its matching key is collected.
- Room 23's pillar and room 30's climb are checked against the real jump envelope: the maximum rise is ~129px and a full running jump covers ~230px, so every required jump was measured in-game rather than estimated.
- Door triggers extend to the right wall so a fast jump can't sail past one.
- Tiny WebAudio synth for jumps, landings, deaths, doors and the victory jingle.
- **Lo-fi background music**: a ~104 second loop (74 BPM) synthesised live in the browser — a ii-V-I-vi progression with a soft electric-piano comp, upright bass, brushed drums, swung hats and a sparse pentatonic melody. It plays continuously on every screen and loops seamlessly. No audio file is loaded.
- Music starts on the first tap, click or key press. Pausing freezes the music until you resume, restart or quit to the menu. `M` mutes both music and sound effects.
- Mute and best time live in `localStorage`. Only full runs from the first room of each mode with debug mode off can set a best time. Skipping ahead starts a practice run.

## Dev shortcuts

Use `?chapter=afterglow&room=2` to practise Stardrop. [Start at High Note](./index.html?chapter=afterglow&room=5) for the ten new rooms or [jump to Constellation](./index.html?chapter=afterglow&room=14) for the finale. Starting partway through a chapter leaves your best time alone.

- `?room=11` — boot straight into a room (0–44, zero-based).
- `?debug=1` — expose `window.__MONO` with the game state, input, teleport and room/transition helpers.

`preview.png` is a montage of rooms 1, 3, 6, 9, 11 and 12.

`raccoon-io.html` is an unrelated earlier prototype kept in the folder for reference; it is not part of the game.

## Browser checks

With the local server running on port 8000 and Playwright CLI installed, run these commands from the repository root. The checks use a fresh browser context with its own storage.

```bash
playwright-cli open http://127.0.0.1:8000/
playwright-cli run-code --filename tests/menu.js
playwright-cli run-code --filename tests/game.js
playwright-cli run-code --filename tests/afterglow.js
playwright-cli run-code --filename tests/encore.js
playwright-cli run-code --filename tests/orbit.js
playwright-cli close
```
