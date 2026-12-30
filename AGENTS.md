# Instructions for Claude and ChatGPT animation agents

Read [SKILL.md](SKILL.md) before changing a shot or creating an episode. Use [README.md](README.md) for setup and rendered references. Work in a copy for each new episode so the working example remains reproducible.

For a reusable location or a street cast, check [CITY.md](CITY.md) before building new geometry. Use `npm run city:preview` from `scripts/` to inspect a preset. The `city` catalog entry is a location reel, not a story. If the request is only for a preset shot, use the existing configuration rather than authoring a new episode.

When asked for another episode, read [SERIES.md](SERIES.md) and `scripts/episodes/catalog.mjs` first. Create a new episode module and catalog entry. Preserve existing entries. A new voiceover, title, recolor or variation of an existing prop sequence does not count as a new episode. Compare your proposed opening, central action and final image against both existing stories before rendering.

## Match the example

1. **Stage the action.** Establish one camera side, who owns each prop, and where objects rest. In the sample, Dede is on the left, the chicken near the middle and Dad on the right. Camera movement should reveal the geography, not reverse it. Compare frames [01](assets/orbit-frames/01.jpg), [12](assets/orbit-frames/12.jpg) and [16](assets/orbit-frames/16.jpg).
2. **Draw the performance.** Keep characters as outlined 2D drawings. Use separate eyes, brows, beak or mouth, feet and wing or arm poses. The viewer should understand the main action even if the camera is locked. Time eye direction before a reach, then hand contact, then the object's movement. Avoid loops that only shake or rotate a still.
3. **Keep the set in 3D.** Position a foreground prop, a hero on the worktop and a background landmark at different depths. Lock textures to the geometry. The exported GLBs are static examples; `scripts/scene.js` builds the actual animated shot procedurally.
4. **Orbit with intent.** Study `framing()` and `orbit()` at 9.96–14.64 s. The example sweeps roughly −56° to +48° around the operator. See frames [07](assets/orbit-frames/07.jpg), [08](assets/orbit-frames/08.jpg) and [09](assets/orbit-frames/09.jpg). Keep the subject readable as the shelving gives way to the window. Use a smaller arc when a handoff needs stable screen direction.
5. **Review contact frames.** Inspect two frames before contact, the contact itself and two after. Verify the hand, prop and supporting surface across the shot. At 60 fps, check each sampled time at `round(seconds * 60)` and add those numbers to the preview list in `scripts/render.mjs`. Inspect the start, apex and landing for moving objects. Fix clipping, foot sliding and disappearing props before delivery.

## New episode handoff

Use `npm run voice` in `scripts/` only for requested ElevenLabs speech. See the README for the ignored root `.env` and `private/narration.txt`. Never print the key or include local secrets or generated narration in a commit. For a local soundtrack or silent preview use the normal renderer; no provider request is needed.

Write a beat sheet before coding: `start–end | spoken line | eye/hand pose | object state | camera pivot | SFX`. Use the actual voice timing if available. Rebuild actions and camera cues for the new story; changing `SHORT_AUDIO` alone only changes sound and mouth amplitude. Default to a 9:16, 1080 × 1920, 60 fps master. Leave dialogue captions off unless requested. Keep the narration and any private inputs local. Do not publish or push unless explicitly requested.

Return the requested deliverable, a preview or selected stills, and the checks actually run. When local execution is unavailable, provide editable files and commands and clearly identify the render as pending.
