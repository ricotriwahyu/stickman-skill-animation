# Stickman Skill Animation

**Draw the cast in 2D. Build the room in 3D. Move the camera around the joke.**

This reusable animation skill for **Claude and ChatGPT** includes two standalone episodes, a Three.js renderer, transparent character poses and textured GLB models. The cast shares a drawing rig. Each story has its own staging, timing, props, sound cues and camera moves.

## City kit · ready to render

Pick a set, one or two actors, an action and a camera in [`scripts/city.json`](scripts/city.json). From `scripts/`, run `npm ci` once, then `npm run city:preview` or `npm run city`. No scene code is needed for a preset shot. [Full guide and examples](CITY.md).

| Six 3D locations | 24 characters · five poses each |
|:---:|:---:|
| [![Location gallery](assets/city/locations.jpg)](assets/city/sets/) | [![Cast gallery](assets/city/characters.jpg)](assets/city/cast/) |

## Episode 02 · Warung Air

Dede buys a secondhand fan. At level two, Dad loses his cap. At level three, the diner takes off. Dad starts serving in-flight meals and finds a new way to charge for takeout.

| The fan | Level two | The reveal |
|:---:|:---:|:---:|
| ![Dede and the fan](assets/warung-air/01.jpg) | ![Dad loses his cap](assets/warung-air/02.jpg) | ![The diner takes off](assets/warung-air/03.jpg) |
| **Cabin announcement** | **In-flight meal** | **Takeout** |
| ![Dad at the mic](assets/warung-air/04.jpg) | ![Fried rice](assets/warung-air/05.jpg) | ![Meal by parachute](assets/warung-air/06.jpg) |

[Episode script](scripts/episodes/warung-air.txt) · [Choreography](scripts/episodes/warung-air.js) · [How to make episode 3](SERIES.md)

## Episode 01 · Ayam Salah Sambung

A chicken swallows a SIM card, becomes a phone operator and lays an egg for every number dialed. Then Dad enters his birth year.

Three angles from the same continuous shot. The camera moves around the counter while the chicken remains a hand-drawn-style 2D character.

| Left · 10.40 s | Center · 11.92 s | Right · 14.27 s |
|:---:|:---:|:---:|
| ![Shelves behind the operator](assets/orbit-frames/07.jpg) | ![Chicken answering the call](assets/orbit-frames/08.jpg) | ![Window behind the operator](assets/orbit-frames/09.jpg) |

## Use the skill

Download the repository. Give your agent [SKILL.md](SKILL.md) and the project files together. For a local skills directory, keep `SKILL.md`, `scripts/` and `assets/` in one folder named `hybrid-shorts-orbit`. A chat-only session can help plan shots; local rendering needs the tools below.

Claude and ChatGPT agents that read [AGENTS.md](AGENTS.md) can start there. Otherwise, explicitly point the agent to both instruction files. Try this prompt:

```text
Read AGENTS.md, SKILL.md and SERIES.md. Create episode 3 in Indonesian.
Keep the 2D cast and textured 3D warung. Invent three premises and pick
the most distinct one. Give it a new physical gag and a new final image.
Add a module and catalog entry without replacing the previous episodes.
Write the beat sheet and render a preview first. Use silent timing if no
voice is supplied. Export the finished episode at 1080x1920, 60 fps and
check the output with ffprobe. Keep private recordings out of Git.
```

## Render an episode

Use Node.js 26, npm, desktop Chrome, and FFmpeg on your PATH. Preview sheets also use Python 3 with Pillow (`python -m pip install Pillow`). If Chrome is installed in a custom location, set `CHROME_PATH` to its executable.

```sh
cd scripts
npm ci
node render.mjs --episode warung-air --preview
node render.mjs --episode warung-air
```

| Episode ID | Length at 60 fps | Preview | Output |
|---|---|---|---|
| `petok` (default) | 1,687 frames · 28.12 s | `scripts/orbit.jpg` | `output/short.mp4` |
| `warung-air` | 1,872 frames · 31.20 s | `output/warung-air-preview.jpg` | `output/warung-air.mp4` |

Both render at 1080 × 1920. Without audio, the renderer uses demonstration mouth poses. Set `SHORT_AUDIO` to your episode's premixed soundtrack to include sound. Audio is trimmed or padded to the episode duration. `node render.mjs --assets` exports the original episode's models and PNGs to `aset-editor/`.

## Optional ElevenLabs voiceover

1. Copy [`.env.example`](.env.example) to `.env` in the **repository root**. Enter your `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID` locally. `ELEVENLABS_MODEL_ID` defaults to `eleven_v4`. Environment variables override the file.
2. Create `private/narration.txt` for episode 1, or copy `scripts/episodes/warung-air.txt` to `private/warung-air.txt` for episode 2. Use UTF-8.
3. From `scripts/`, run `npm run voice` to generate the narration alone, or `npm run render:voice` to generate and render in one step. These commands send the script to [ElevenLabs](https://elevenlabs.io/docs/api-reference/text-to-speech/convert) and may use credits on a cache miss.

For episode 2, use `npm run voice -- --episode warung-air` or `npm run render:voice -- --episode warung-air`. `SHORT_AUDIO` takes priority over generation. Otherwise, the renderer reuses a matching `private/voice-*.mp3` for the same text, model and voice. Preview and asset export never request speech. Keep `.env` and `private/` local; both are ignored by Git. Check new recordings against the scene timing before rendering.

## Assets

| Directory | Contents |
|---|---|
| [Characters](assets/characters/) | Nine transparent PNG poses for the chicken, son and father. |
| [Models](assets/models/) | Static GLB set plus phone, dock, SIM, mug, egg and bucket. The animation lives in the renderer. |
| [Environment](assets/environment/) | Fifteen PNG textures, including wood, tile, storefront signs and screen art. |
| [Sound effects](assets/audio/) | Two optional CC0 effects for a custom mix. |
| [Renderer](scripts/scene.js) | Vector poses, 3D set, prop paths, camera choreography and compositing. |

## Storyboard

These stills and the orbit triptych above are 18 frames from the final render. Click a frame to enlarge it.

| Calling | Something vibrates | Remembering yesterday |
|:---:|:---:|:---:|
| ![Phone on the counter](assets/orbit-frames/01.jpg) | ![Chicken reacts](assets/orbit-frames/02.jpg) | ![The caller remembers](assets/orbit-frames/03.jpg) |
| **Falling SIM** | **Among the corn** | **One quick peck** |
| ![SIM falls](assets/orbit-frames/04.jpg) | ![SIM on tabletop](assets/orbit-frames/05.jpg) | ![Chicken picks it up](assets/orbit-frames/06.jpg) |
| **Press one** | **First egg** | **Press three** |
| ![Dialing one](assets/orbit-frames/10.jpg) | ![First egg drops](assets/orbit-frames/11.jpg) | ![Dialing three](assets/orbit-frames/12.jpg) |
| **More eggs** | **Dad has an idea** | **Bucket ready** |
| ![Eggs roll](assets/orbit-frames/13.jpg) | ![Dad reacts](assets/orbit-frames/14.jpg) | ![Bucket lands](assets/orbit-frames/15.jpg) |
| **Handoff** | **1978** | **Too late** |
| ![Passing the phone](assets/orbit-frames/16.jpg) | ![Dad enters his birth year](assets/orbit-frames/17.jpg) | ![1978 reflected in the eyes](assets/orbit-frames/18.jpg) |

## License and credits

[MIT](LICENSE) covers the original code, skill, artwork, models and screenshots. The two effects retain their [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) dedication: [cartoon-sound-single-boing by sdroliasnick](https://freesound.org/people/sdroliasnick/sounds/731262/) and [Cartoon Pop (Distorted) by unfa](https://freesound.org/people/unfa/sounds/245646/). Dependencies retain their respective licenses.
