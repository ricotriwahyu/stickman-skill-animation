---
name: hybrid-shorts-orbit
description: Create or revise a vertical comedy Short with animated 2D characters, a textured 3D set, prop interaction and an orbiting camera. Use for hybrid cartoon Shorts, turning a narration into timed shots, or fixing slideshow motion, broken POV and floating props.
---

# Hybrid Shorts Orbit

Read `README.md` for setup and [SERIES.md](SERIES.md) for the recurring style, past gags and new-episode workflow. `scripts/scene.js` contains shared stage tools and the original story. `scripts/episodes/warung-air.js` demonstrates a separate story, prop system and camera sequence. Add a separate module for each new request; never replace a prior episode just to change the plot.

## Plan the gag

1. Match the user's language. Draft three different premises and pick the one furthest from recent stories while honoring the brief. Vary the comic structure: misunderstanding, role reversal, false victory or a literal interpretation. Leave space for a silent reaction. If only a script is requested, stop there.
2. Use the supplied voice track to mark the first spoken word, each prop contact, the reveal and the last word. If no recording exists, mark timing as provisional. Keep private audio outside the repository.
3. List each shot as `seconds | subject | action | contact point | camera | sound`. Give each important prop a starting location, a holder and a final location. Make handoffs visible.

## Build the shot

For city shots consult [CITY.md](CITY.md). Choose an existing set and cast before modeling anything new. `scripts/city.json` controls a reusable one-shot preset. For original choreography, import `buildWorld` from `city-world.js` and `castPainter` from `city-cast.js` as shown in `scripts/episodes/city.js`. Keep the same character IDs across cuts. Props and timing that are specific to a new joke belong in the new episode module.

- Start from `chicken()` and `human()` for vector acting. Redraw joint poses every frame. Anticipate a peck with a glance, hit the prop on the word and recover afterward. Blink across expression changes. Avoid constant unmotivated rocking.
- Keep the drawings flat. Use `puppet()` to turn them with the lens. Use world-space targets from `handset()` and `joint()` for hands. Keep the phone supported until someone holds it. Check the rim, bottom and contact shadow of each moving object in `props()`.
- Build depth with fixed wood grain, tile, cabinet faces, overlapping foreground objects and a softer background. Place consistent light and contact shadows before adding particles. The PNGs and GLBs in `assets/` are editable exports. Change the procedural builders in `scene.js` to change the rendered scene.
- In `framing()`, use a pivot, radius, azimuth and elevation for orbit shots. Keep one side of the action axis. Preview the beginning, middle and end of the arc for obstructions, face distortion and screen direction. For a simple push-in, change distance without sweeping the room.
- Use the user's permitted soundtrack. Mix short effects at actual contacts and leave room for speech. `SHORT_AUDIO` accepts a premixed file; the optional effects are credited in the README. The audio envelope drives jaw motion, not phoneme recognition.

## Optional narration

Prefer an existing `SHORT_AUDIO` file. For requested ElevenLabs synthesis, use the root `.env.example` as a template for an ignored `.env`. Read `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID` through the Node helper, never the browser. Keep the script in `private/narration.txt`. From `scripts/` run `npm run voice` and measure the resulting MP3 before retiming the action. `npm run render:voice` also renders. Cache misses send text to the provider and may consume credits. Ordinary renders use a matching cached narration or the silent demo. Do not put credentials in prompts, logs, source or archives.

## Render and check

From `scripts/`, run `npm ci` then `node render.mjs --episode <id> --preview`. Inspect the sheet in `output/` (`scripts/orbit.jpg` for `petok`). Choose the episode length and preview frames in the catalog; the renderer derives audio trim, envelope and loop length. Keep 60 fps unless the user requests otherwise. Use `npm run voice -- --episode <id>` only for requested synthesis. Read the `voice` field to locate `private/<voice>.txt`.

Run `node render.mjs --episode <id>` for the MP4. `--assets` only exports the original `petok` set. Validate the finished file with `ffprobe -v error -count_frames -show_streams ../output/<output>.mp4`. Compare the decoded frame count, aspect ratio, frame rate and audio duration to the brief. Inspect frames around each handoff, impact and camera reversal. Report what was actually verified and link the output.
