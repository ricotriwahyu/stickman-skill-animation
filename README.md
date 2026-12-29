# Stickman Skill Animation

**Draw the cast in 2D. Build the room in 3D. Move the camera around the joke.**

This reusable animation skill works with **Claude and ChatGPT**. It includes a working Three.js scene, transparent character poses and textured GLB models. The example is *Ayam Salah Sambung* (Wrong Number): a chicken swallows a SIM card, becomes a phone operator and lays an egg for every number dialed. Then Dad enters his birth year.

## The orbit

Three angles from the same continuous shot. The camera moves around the counter while the chicken remains a hand-drawn-style 2D character.

| Left · 10.40 s | Center · 11.92 s | Right · 14.27 s |
|:---:|:---:|:---:|
| ![Shelves behind the operator](assets/orbit-frames/07.jpg) | ![Chicken answering the call](assets/orbit-frames/08.jpg) | ![Window behind the operator](assets/orbit-frames/09.jpg) |

## Use the skill

Download the repository. Give your agent [SKILL.md](SKILL.md) and the project files together. For a local skills directory, keep `SKILL.md`, `scripts/` and `assets/` in one folder named `hybrid-shorts-orbit`. A chat-only session can help plan shots; local rendering needs the tools below.

Claude and ChatGPT agents that read [AGENTS.md](AGENTS.md) can start there. Otherwise, explicitly point the agent to both instruction files. Try this prompt:

```text
Read AGENTS.md and SKILL.md. Create a new 25-second Indonesian comedy Short
in a copy of this project. Dede scans an egg at checkout. The chicken prints
a receipt. Dad asks for a refund and the chicken takes the egg back.
Keep the 2D cast and textured 3D warung. Show the scanner touching the egg,
orbit the chicken as the receipt unrolls, then hold on Dad's reaction.
Write the beat sheet and render a preview first. Use silent timing if no
voice is supplied. Export the finished episode at 1080x1920, 60 fps and
check the output with ffprobe. Keep private recordings out of Git.
```

## Rebuild the example

Use Node.js 26, npm, desktop Chrome, and FFmpeg on your PATH. Preview sheets also use Python 3 with Pillow (`python -m pip install Pillow`). If Chrome is installed in a custom location, set `CHROME_PATH` to its executable.

```sh
cd scripts
npm ci
node render.mjs --preview
node render.mjs --assets
node render.mjs
```

The commands create `scripts/orbit.jpg`, `aset-editor/` and `output/short.mp4`. The default render is silent with demonstration mouth poses. To drive mouth motion and include audio, set `SHORT_AUDIO` to an absolute path to your own premixed soundtrack **outside the repository** before rendering. The 1,687-frame example runs for 28.12 seconds at 60 fps, 1080 × 1920. Audio is trimmed or padded to fit. For a different story length, retime the cues as described in the skill.

## Optional ElevenLabs voiceover

1. Copy [`.env.example`](.env.example) to `.env` in the **repository root**. Enter your `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID` locally. `ELEVENLABS_MODEL_ID` defaults to `eleven_v4`. Environment variables override the file.
2. Create `private/narration.txt` in the same root, using UTF-8. Write the lines to speak, including any delivery tags, e.g. `[curious] Kok tiap gue nelepon, ayam gue geter?`.
3. From `scripts/`, run `npm run voice` to generate the narration alone, or `npm run render:voice` to generate and render in one step. These commands send the script to [ElevenLabs](https://elevenlabs.io/docs/api-reference/text-to-speech/convert) and may use credits on a cache miss.

`SHORT_AUDIO` takes priority over generation. Otherwise, the renderer reuses a matching `private/voice-*.mp3` for the same text, model and voice. With no matching audio, `npm run render` produces a silent demo. Preview and asset export never request speech. Keep `.env` and `private/` local; both are ignored by Git. For a new recording, check the voice timing before exporting the fixed-length example.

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
