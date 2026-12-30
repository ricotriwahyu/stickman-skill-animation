# Same world, new episode

The shared style is a constraint on how to draw, not a plot template. Unless the user asks for a remake, create a new sequence of visible causes and effects. An episode should be recognizable with the sound muted and the title hidden.

## Keep these consistent

- Dede has a red shirt, name badge and swept hair. Dad has a moustache, teal shirt and black cap. Draw both with the shared `human()` rig. Removing a costume item is fine when its movement is part of the joke.
- Use plum outlines, warm cream faces, thin jointed arms, warm highlights, cool contact shadows and saturated teal accents. Characters remain 2D; the counter, furniture and hero props have depth.
- The camera stays outside the characters. Track the cause of the joke, stage a reaction and let the result read. An orbit is available, not mandatory. Keep hand contact visible and preserve screen direction.
- Deliver 9:16 at 60 fps with original Indonesian dialogue unless requested otherwise. Time speech to gestures, use brief sound effects on contacts, and let silence set up the surprise.

## Episode ledger

| ID | Opening | Comic device | New motion | Last image |
|---|---|---|---|---|
| `petok` | A chicken vibrates during a call | A swallowed SIM converts keypad digits to eggs | Peck, operator orbit, rolling eggs, phone handoff | 1978 reflected in the chicken's eyes |
| `warung-air` | A secondhand fan on the counter | Wind turns the diner into an airline | Fan spin, flying cap, rooftop lift-off, microphone announcement | A parachuted rice box with a surcharge |

## Before writing episode 3 and later

1. Read the ledger plus `scripts/episodes/catalog.mjs` and any additional episode modules. Sketch three pitches with **different mechanics**, not three wordings of one joke. Respect specific user requests over novelty rules.
2. Select a pitch whose hero prop, physical event, main camera move and final image differ from the last two. If the last story escalates numbered settings, try a chase, a mix-up, a visual pun or a role reversal. Do not keep a phone, eggs, fan, aircraft or parachute on screen just because a demo contained them.
3. Write a time-coded beat sheet. Specify the opening silhouette, at least two new prop actions, a reaction close-up, and the final visual payoff. Decide who holds each object at every handoff. Use a new sound motif and film the action in a new order.
4. Append the new entry to the ledger with the actual ending. This is how future agents remember prior stories across sessions. The renderer does not invent narratives on its own.

## Implement a new episode

- Use a new lowercase slug such as `lost-order`. Add `scripts/episodes/<slug>.js`, its dialogue and a unique catalog entry `{frames, output, voice, samples}`. `frames = Math.ceil(seconds * 60)`; `samples` are integer frame indices in `[0,frames)`. Do not reuse another episode's output or narration file.
- Export `create(stage)` returning `{frame(t, amp)}`. `t` is in seconds; `amp` is the current mouth envelope. Build meshes and textures once in `create`. Recompute their transforms from time in `frame` so preview frames work out of order. See `warung-air.js` for `action`, `lens`, `interior`, `exterior` and `accents`. Write new choreography instead of copying their timing.
- `stage` is provided by `window.loadEpisode` in `scripts/scene.js`. It exposes `T`, `sc`, `room`, `camera`, drawing helpers and `human(isDad,x,{lay:0},pose)`. Provide `lean`, `walk`, `lift`, `eyeDir`, `surprised`, `blink`, `nod`, `talk` and `arms(arm,shoulder)` in `pose`. Optional `hat()` overrides the father's cap. Hide any unused `stage.actors` explicitly.
- `stage.drawStage()` draws the main room. `stage.drawStage(otherScene,null)` draws an independent location. Add effects via `stage.canvas()`. Return `stage.output.toDataURL('image/jpeg',.96).split(',')[1]`. Use `stage.key` for timing and `stage.go` for easing. New episodes start with the first episode's props hidden.
- Use the episode-specific private narration file, or provide `SHORT_AUDIO` for the current mix only. From `scripts/`, run `node render.mjs --episode <slug> --preview`, then `node render.mjs --episode <slug>`. Check visual continuity on the preview and rendered MP4. Rerun the original previews if you edit shared character or stage code.
