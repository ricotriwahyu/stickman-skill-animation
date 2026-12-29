---
name: hybrid-shorts-orbit
description: Create or revise a vertical comedy Short with animated 2D characters, a textured 3D set, prop interaction and an orbiting camera. Use for hybrid cartoon Shorts, turning a narration into timed shots, or fixing slideshow motion, broken POV and floating props.
---

# Hybrid Shorts Orbit

Work in a copy of this directory. Read `README.md` for setup. The example in `scripts/scene.js` is a specific 28-second story, not a generic script-to-video converter. Adapt it to the new story instead of swapping just the audio.

## Plan the gag

1. Match the user's language. Start with one impossible situation, show the rule twice, then have another character abuse it. Leave space for a silent reaction. If only a script is requested, stop there.
2. Use the supplied voice track to mark the first spoken word, each prop contact, the reveal and the last word. If no recording exists, mark timing as provisional. Keep private audio outside the repository.
3. List each shot as `seconds | subject | action | contact point | camera | sound`. Give each important prop a starting location, a holder and a final location. Make handoffs visible.

## Build the shot

- Start from `chicken()` and `human()` for vector acting. Redraw joint poses every frame. Anticipate a peck with a glance, hit the prop on the word and recover afterward. Blink across expression changes. Avoid constant unmotivated rocking.
- Keep the drawings flat. Use `puppet()` to turn them with the lens. Use world-space targets from `handset()` and `joint()` for hands. Keep the phone supported until someone holds it. Check the rim, bottom and contact shadow of each moving object in `props()`.
- Build depth with fixed wood grain, tile, cabinet faces, overlapping foreground objects and a softer background. Place consistent light and contact shadows before adding particles. The PNGs and GLBs in `assets/` are editable exports. Change the procedural builders in `scene.js` to change the rendered scene.
- In `framing()`, use a pivot, radius, azimuth and elevation for orbit shots. Keep one side of the action axis. Preview the beginning, middle and end of the arc for obstructions, face distortion and screen direction. For a simple push-in, change distance without sweeping the room.
- Use the user's permitted soundtrack. Mix short effects at actual contacts and leave room for speech. `SHORT_AUDIO` accepts a premixed file; the optional effects are credited in the README. The audio envelope drives jaw motion, not phoneme recognition.

## Optional narration

Prefer an existing `SHORT_AUDIO` file. For requested ElevenLabs synthesis, use the root `.env.example` as a template for an ignored `.env`. Read `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID` through the Node helper, never the browser. Keep the script in `private/narration.txt`. From `scripts/` run `npm run voice` and measure the resulting MP3 before retiming the action. `npm run render:voice` also renders. Cache misses send text to the provider and may consume credits. Ordinary renders use a matching cached narration or the silent demo. Do not put credentials in prompts, logs, source or archives.

## Render and check

From `scripts/`, run `npm ci` and `node render.mjs --preview`. Inspect `orbit.jpg`. For a new episode, replace the preview frame list, timing in `track`, `framing()`, character cues, `keypad`, `eggtimes`, `props()` and `overlay()`. Set the envelope length and frame loop in `render.mjs` to `ceil(duration * 60)`, and match audio trim to the duration. Keep the example's 60 fps unless the user requests otherwise.

Run `node render.mjs` for the MP4 and `node render.mjs --assets` when separate PNG and static GLB exports are needed. These commands replace their generated outputs. Validate the finished file with `ffprobe -v error -count_frames -show_streams ../output/short.mp4`. Compare the decoded frame count, aspect ratio, frame rate and audio duration to the brief. Inspect frames around each handoff, impact and camera reversal. Report what was actually verified and link the output.
